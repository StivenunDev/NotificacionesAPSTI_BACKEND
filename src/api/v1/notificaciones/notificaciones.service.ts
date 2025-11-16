import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { CreateNotificationDto } from './dto/create-notification.dto';

// --- Servicios de Capa 1 (Base) ---
import { MensajeService } from 'src/mensaje/mensaje.service';
import { PlantillaMensajeService } from 'src/plantilla_mensaje/plantilla_mensaje.service';
import { AdjuntoMensajeService } from 'src/adjunto_mensaje/adjunto_mensaje.service';
import { DespachoMensajeService } from 'src/despacho_mensaje/despacho_mensaje.service';
import { DestinoMensajeService } from 'src/destino_mensaje/destino_mensaje.service';
import { EstadoMensaje } from 'src/mensaje/dto/create-mensaje.dto';
import { EstadoDespacho } from 'src/despacho_mensaje/dto/create-despacho_mensaje.dto';
import { CreateDestinoMensajeDto } from 'src/destino_mensaje/dto/create-destino_mensaje.dto';
import { DataSource, In } from 'typeorm';
import { Mensaje } from 'src/mensaje/entities/mensaje.entity';
import { DespachoMensaje } from 'src/despacho_mensaje/entities/despacho_mensaje.entity';
import { DestinoMensaje } from 'src/destino_mensaje/entities/destino_mensaje.entity';
import { AdjuntoMensaje } from 'src/adjunto_mensaje/entities/adjunto_mensaje.entity';

@Injectable()
export class NotificacionesService {
    private readonly logger = new Logger(NotificacionesService.name);

    constructor(
        // Inyectamos el 'DataSource' para manejar transacciones
        private readonly dataSource: DataSource,

        // Inyectamos los servicios base (Capa 1)
        private readonly mensajeService: MensajeService,
        private readonly plantillaService: PlantillaMensajeService,
        private readonly adjuntoService: AdjuntoMensajeService,
        private readonly despachoService: DespachoMensajeService,
        private readonly destinoService: DestinoMensajeService,
    ) {}

    /**
     * Orquesta la creación de una notificación completa dentro de una transacción.
     */
    async createNotification(createDto: CreateNotificationDto) {
        this.logger.log('Iniciando creación de notificación...');

        // --- 1. Lógica de pre-validación (fuera de la transacción) ---
        let titulo = createDto.titulo;
        let cuerpo = createDto.cuerpo;

        if (createDto.plantillaId) {
        this.logger.log(
            `Buscando plantilla ID: ${createDto.plantillaId}`,
        );
        const plantilla = await this.plantillaService.findOne(
            createDto.plantillaId,
        );
        // Pre-llenar campos si están vacíos en el DTO
        titulo = createDto.titulo ?? plantilla.tituloTemplate ?? '';
        cuerpo = createDto.cuerpo ?? plantilla.cuerpoTemplate ?? '';
        }

        // --- 2. Transacción de Base de Datos ---
        // Usamos una transacción para asegurar que todas las inserciones
        // (Mensaje, Despacho, Destinos) ocurran con éxito, o ninguna lo haga.
        
        // Obtenemos los repositorios de TypeORM
        const queryRunner = this.dataSource.createQueryRunner();
        await queryRunner.connect();
        await queryRunner.startTransaction();

        try {
        // 2.a. Crear el Mensaje
        this.logger.log('Creando entidad Mensaje...');
        const nuevoMensaje = queryRunner.manager.create(Mensaje, {
            titulo: titulo,
            cuerpo: cuerpo,
            plantillaId: createDto.plantillaId ?? undefined,
            creadoPor: createDto.creadoPor ?? 'admin',
            estado: EstadoMensaje.PUBLICADO,
            publico: createDto.enviarATodos,
            canalesPreferidos: createDto.canales,
        });
        const mensajeGuardado = await queryRunner.manager.save(nuevoMensaje);

        // 2.b. Crear el Despacho
        this.logger.log('Creando entidad DespachoMensaje...');
        const nuevoDespacho = queryRunner.manager.create(DespachoMensaje, {
            mensajeId: mensajeGuardado.id,
            canales: createDto.canales,
            programadoPara: createDto.programadoPara ?? undefined,
            estado: EstadoDespacho.PROGRAMADO,
            enviarATodos: createDto.enviarATodos,
            creadoPor: createDto.creadoPor ?? 'admin',
            filtrosMetadata: null, // Asumimos null por ahora
        });
        await queryRunner.manager.save(nuevoDespacho);

        // 2.c. Crear los Destinos (si no es para todos)
        if (!createDto.enviarATodos) {
            const destinosACrear: Partial<DestinoMensaje>[] = [];

            (createDto.carreraIds ?? []).forEach((carreraId) => {
            destinosACrear.push({
                mensajeId: mensajeGuardado.id,
                carreraId: carreraId,
                cicloId: null,
            });
            });

            (createDto.cicloIds ?? []).forEach((cicloId) => {
            destinosACrear.push({
                mensajeId: mensajeGuardado.id,
                carreraId: null,
                cicloId: cicloId,
            });
            });

            if (destinosACrear.length > 0) {
            this.logger.log(`Creando ${destinosACrear.length} destinos...`);
            const destinos = queryRunner.manager.create(
                DestinoMensaje,
                destinosACrear,
            );
            await queryRunner.manager.save(destinos);
            } else {
            this.logger.warn('Mensaje no es para todos, pero no se especificaron carreras/ciclos.');
            }
        }

        // 2.d. (Opcional) Vincular Adjuntos
        // Usamos el servicio base porque esta acción es simple y puede ocurrir
        // dentro de la transacción.
        if (createDto.adjuntoIds && createDto.adjuntoIds.length > 0) {
            this.logger.log(`Asignando ${createDto.adjuntoIds.length} adjuntos...`);
            await queryRunner.manager.update(
            AdjuntoMensaje,
            { id: In(createDto.adjuntoIds) },
            { mensajeId: mensajeGuardado.id },
            );
        }

        // ¡Éxito! Confirmamos la transacción
        await queryRunner.commitTransaction();
        this.logger.log(`Notificación ${mensajeGuardado.id} creada exitosamente.`);
        
        // Devolvemos el mensaje creado
        return mensajeGuardado;

        } catch (err) {
        // ¡Error! Deshacemos todos los cambios
        this.logger.error('Error durante la transacción, revirtiendo...', err.stack);
        await queryRunner.rollbackTransaction();
        throw new InternalServerErrorException(
            'No se pudo crear la notificación',
            err.message,
        );
        } finally {
        // Siempre liberamos el queryRunner
        await queryRunner.release();
        }
    }
}