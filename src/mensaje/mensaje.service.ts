import { Injectable, NotFoundException, InternalServerErrorException } from '@nestjs/common';
import { CreateMensajeDto } from './dto/create-mensaje.dto';
import { UpdateMensajeDto } from './dto/update-mensaje.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Mensaje } from './entities/mensaje.entity';
import { Repository , DataSource} from 'typeorm';
import { AdjuntoMensaje } from 'src/adjunto_mensaje/entities/adjunto_mensaje.entity';
import { privateDecrypt } from 'crypto';
import { DespachoMensaje } from 'src/despacho_mensaje/entities/despacho_mensaje.entity';
import { LogEntrega } from 'src/log_entrega/entities/log_entrega.entity';

@Injectable()
export class MensajeService {
  constructor(
    @InjectRepository(Mensaje)
    private readonly mensajeRepository: Repository<Mensaje>,

    @InjectRepository(AdjuntoMensaje)
    private readonly adjuntoRepository: Repository<AdjuntoMensaje>,
    private readonly dataSource: DataSource,

    @InjectRepository(DespachoMensaje) private despachoRepo: Repository<DespachoMensaje>,
    @InjectRepository(LogEntrega) private logRepo: Repository<LogEntrega>,
  ) {}

  async create(createMensajeDto: CreateMensajeDto): Promise<Mensaje> {

    const queryRunner = this.dataSource.createQueryRunner();

    await queryRunner.connect();
    await queryRunner.startTransaction();


    try {
      // A. Preparar y Guardar el Mensaje
      // Extraemos los campos que NO van en la tabla mensaje (limpieza)
      const { adjuntos, estudiantesIds, adminId, canalesPreferidos,   ...mensajeData } = createMensajeDto;

      const nuevoMensaje = this.mensajeRepository.create({
    ...mensajeData,
    adminId: adminId,
    creadoEn: new Date() // <--- AGREGAR ESTA LÍNEA (Fuerza la fecha actual)
});
      // Usamos queryRunner.manager para que sea parte de la transacción
      const mensajeGuardado = await queryRunner.manager.save(nuevoMensaje);

      // B. Procesar ADJUNTOS (Si existen)
      if (adjuntos && adjuntos.length > 0) {
        const entidadesAdjuntos = adjuntos.map((url) => {
          return this.adjuntoRepository.create({
            mensajeId: mensajeGuardado.id, // Vinculamos con el ID generado
            nombreOriginal: 'Archivo Adjunto', // O podrías enviar el nombre desde Android
            url: url,
            contentType: 'application/octet-stream', // Valor por defecto seguro
            tamanoBytes: '0', // String, ya que tu entidad usa bigint/string
          });
        });
        // Guardamos todos los adjuntos en lote
        await queryRunner.manager.save(entidadesAdjuntos);
      }

      if (estudiantesIds && estudiantesIds.length > 0) {
// A. Crear un registro "Padre" del despacho
    const nuevoDespacho = this.despachoRepo.create({
        mensajeId: mensajeGuardado.id, // o mensajeGuardado.id
        adminId: createMensajeDto.adminId,
        canales: ['push'], // Ejemplo, o tomar de createMensajeDto.canalesPreferidos
        estado: 'programado', // o 'enviando'
        creadoEn: new Date(),
        enviarATodos: false,
        filtrosMetadata: {}
    });
    const despachoGuardado = await queryRunner.manager.save(nuevoDespacho);

    // B. Crear los registros individuales para cada estudiante (Logs)
    const logs = estudiantesIds.map((idEstudiante) => {
        return this.logRepo.create({
            despachoId: despachoGuardado.id, // ID del despacho padre
            mensajeId: mensajeGuardado.id,
            estudianteId: Number(idEstudiante), // Convertir string a number
            canal: 'push', // Canal por defecto
            estado: 'pendiente',
            intento: 0,
            enviadoATodos: false
        });
    });

    // Guardar todos los logs de golpe
    await queryRunner.manager.save(logs);
      }

      // 2. Confirmamos la transacción (Commit)
      await queryRunner.commitTransaction();

      // 3. Devolvemos el mensaje completo (con relaciones para confirmar)
      return this.findOne(mensajeGuardado.id);
    } catch (error) {
      // Si algo falla, revertimos todo (Rollback)
      await queryRunner.rollbackTransaction();
      throw new InternalServerErrorException('Error al crear el mensaje y sus adjuntos');
    } finally {
      // Liberamos el queryRunner
      await queryRunner.release();
    }
  }

async findAll(): Promise<Mensaje[]> {
    return this.mensajeRepository.find({
      relations: ['plantilla', 'adjuntos', 'despachos'], // Incluimos relaciones útiles
      order: { creadoEn: 'DESC' } // Ordenar por fecha si tienes ese campo
    });
  }

  async findOne(id: number): Promise<Mensaje> {
    const mensaje = await this.mensajeRepository.findOne({
      where: { id},
      relations: ['plantilla', 'adjuntos', 'despachos', 'destinos'],
    });

    if (!mensaje) {
      throw new NotFoundException(`Mensaje con ID ${id} no encontrado`);
    }
    return mensaje;
  }

async update(
  id: number,
  updateMensajeDto: UpdateMensajeDto,
): Promise<Mensaje> {
  
  // 1. SEPARAMOS los datos:
  // Extraemos 'adjuntos' y 'estudiantes_ids' porque NO son columnas de la tabla 'mensajes'.
  // 'mensajeData' se queda con el resto (titulo, cuerpo, etc.)
  const { adjuntos, estudiantesIds, ...mensajeData } = updateMensajeDto;

  // 2. Pre-cargamos la entidad con los nuevos datos LIMPIOS
  const mensaje = await this.mensajeRepository.preload({
    id: id,
    ...mensajeData, // Aquí ya no van los arrays conflictivos
  });

  if (!mensaje) {
    throw new NotFoundException(`Mensaje con ID ${id} no encontrado`);
  }

  // 3. Guardamos
  const mensajeGuardado = await this.mensajeRepository.save(mensaje);

  // Opcional: Si quisieras actualizar adjuntos en el update, 
  // aquí tendrías que poner la lógica similar a la del 'create' 
  // usando la variable 'adjuntos' que extrajimos arriba.

  return mensajeGuardado;
}

async remove(id: number) {
      await this.mensajeRepository.delete(id);
      return { deleted: true };
  }
}