import {
  Injectable,
  NotFoundException,
  InternalServerErrorException,
  Logger,
} from '@nestjs/common';
import { CreateDispositivoDto } from './dto/create-dispositivo.dto';
import { UpdateDispositivoDto } from './dto/update-dispositivo.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Dispositivo } from './entities/dispositivo.entity';
import { Repository } from 'typeorm';

@Injectable()
export class DispositivoService {
  private readonly logger = new Logger(DispositivoService.name);

  constructor(
    @InjectRepository(Dispositivo)
    private readonly dispositivoRepository: Repository<Dispositivo>,
  ) {}

  async registerDevice(
    createDto: CreateDispositivoDto,
    estudianteId: number,
  ): Promise<Dispositivo> {
    if (!estudianteId) {
      this.logger.error(
        'Intento de registrar dispositivo sin estudianteId',
        createDto,
      );
      throw new InternalServerErrorException(
        'El estudianteId es requerido para registrar un dispositivo',
      );
    }

    const { token } = createDto;

    let dispositivo = await this.dispositivoRepository.findOneBy({ token });

    if (dispositivo) {
      // 2. Si existe, actualizarlo
      dispositivo.estudianteId = estudianteId;
      dispositivo.activo = true;
      dispositivo.ultimoUso = new Date();
      dispositivo.proveedor = createDto.proveedor;
      dispositivo.tipo = createDto.tipo;

      // Usamos el operador '??' (Nullish Coalescing)
      // Si createDto.metadata es 'undefined' o 'null', asigna 'null'
      dispositivo.metadata = createDto.metadata ?? null;
      // --- FIN DE LA CORRECCIÓN ---

    } else {
      // 3. Si no existe, crear uno nuevo
      dispositivo = this.dispositivoRepository.create({
        token: createDto.token,
        proveedor: createDto.proveedor,
        tipo: createDto.tipo,
        metadata: createDto.metadata ?? null,

        estudianteId: estudianteId,
        activo: true,
        ultimoUso: new Date(),
      });
    }

    return this.dispositivoRepository.save(dispositivo);
  }

  async deregisterDevice(token: string): Promise<{ message: string }> {
    const dispositivo = await this.dispositivoRepository.findOneBy({ token });

    if (dispositivo) {
      dispositivo.activo = false;
      await this.dispositivoRepository.save(dispositivo);
      return { message: 'Dispositivo desactivado' };
    }

    return { message: 'Dispositivo no encontrado o ya desregistrado' };
  }

  // --- Métodos CRUD para Administración ---

  findAll(): Promise<Dispositivo[]> {
    return this.dispositivoRepository.find({ relations: ['estudiante'] });
  }

  async findOne(id: number): Promise<Dispositivo> {
    const dispositivo = await this.dispositivoRepository.findOne({
      where: { id },
      relations: ['estudiante'],
    });
    if (!dispositivo) {
      throw new NotFoundException(`Dispositivo con ID ${id} no encontrado`);
    }
    return dispositivo;
  }

  async update(
    id: number,
    updateDto: UpdateDispositivoDto,
  ): Promise<Dispositivo> {
    const dispositivo = await this.dispositivoRepository.preload({
      id,
      ...updateDto,
    });

    if (!dispositivo) {
      throw new NotFoundException(`Dispositivo con ID ${id} no encontrado`);
    }

    return this.dispositivoRepository.save(dispositivo);
  }

  async remove(id: number) {
    const dispositivo = await this.findOne(id);
    await this.dispositivoRepository.remove(dispositivo);
    return { message: `Dispositivo con ID ${id} eliminado` };
  }
}