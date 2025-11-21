import { Injectable, InternalServerErrorException, Logger } from '@nestjs/common';
import { CreateNotificationDto } from './dto/create-notification.dto';

import { MensajeService } from 'src/mensaje/mensaje.service';
import { PlantillaMensajeService } from 'src/plantilla_mensaje/plantilla_mensaje.service';
import { AdjuntoMensajeService } from 'src/adjunto_mensaje/adjunto_mensaje.service';
import { DespachoMensajeService } from 'src/despacho_mensaje/despacho_mensaje.service';
import { DestinoMensajeService } from 'src/destino_mensaje/destino_mensaje.service';
import { EstadoMensaje } from 'src/mensaje/dto/create-mensaje.dto';
import { EstadoDespacho } from 'src/despacho_mensaje/dto/create-despacho_mensaje.dto';
import { DataSource, In } from 'typeorm';
import { Mensaje } from 'src/mensaje/entities/mensaje.entity';
import { DespachoMensaje } from 'src/despacho_mensaje/entities/despacho_mensaje.entity';
import { DestinoMensaje } from 'src/destino_mensaje/entities/destino_mensaje.entity';
import { AdjuntoMensaje } from 'src/adjunto_mensaje/entities/adjunto_mensaje.entity';

import { FirebaseService } from 'src/common/firebase/firebase.service';
import { DispositivoService } from 'src/dispositivo/dispositivo.service'; // <--- Importamos el Servicio, no la Entidad


@Injectable()
export class NotificacionesService {
    private readonly logger = new Logger(NotificacionesService.name);

    constructor(
        private readonly dataSource: DataSource,
        private readonly mensajeService: MensajeService,
        private readonly plantillaService: PlantillaMensajeService,
        private readonly adjuntoService: AdjuntoMensajeService,
        private readonly despachoService: DespachoMensajeService,
        private readonly destinoService: DestinoMensajeService,
        private readonly firebaseService: FirebaseService,
        private readonly dispositivoService: DispositivoService,
    ) {}

    async createNotification(createDto: CreateNotificationDto) {
        this.logger.log('Iniciando creación de notificación...');

        let titulo = createDto.titulo;
        let cuerpo = createDto.cuerpo;

        if (createDto.plantillaId) {
        const plantilla = await this.plantillaService.findOne(createDto.plantillaId);
        titulo = createDto.titulo ?? plantilla.tituloTemplate ?? '';
        cuerpo = createDto.cuerpo ?? plantilla.cuerpoTemplate ?? '';
        }

        // --- VALOR POR DEFECTO TEMPORAL ---
        // Si no viene adminId (porque aún no tenemos Auth), usamos 1.
        // const adminId = createDto.adminId ?? 1 ;

        const adminId = createDto.adminId ;
        if (!adminId) {
        // Opcional: Lanzas un error si se te olvida enviarlo en Postman
        throw new InternalServerErrorException('Se requiere un adminId para enviar la notificación');
        }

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
            
            // --- CAMBIO AQUÍ ---
            adminId: adminId, // Usamos adminId en lugar de creadoPor
            // --- FIN CAMBIO ---

            estado: EstadoMensaje.PUBLICADO,
            publico: createDto.enviarATodos,
            canalesPreferidos: createDto.canales, // Asegúrate que tu entidad use 'json' o 'simple-array'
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
            
            // --- CAMBIO AQUÍ ---
            adminId: adminId, // Usamos adminId en lugar de creadoPor
            // --- FIN CAMBIO ---
            
            filtrosMetadata: null,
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
            }
        }

        // 2.d. (Opcional) Vincular Adjuntos
        if (createDto.adjuntoIds && createDto.adjuntoIds.length > 0) {
            await queryRunner.manager.update(
            AdjuntoMensaje,
            { id: In(createDto.adjuntoIds) },
            { mensajeId: mensajeGuardado.id },
            );
        }

        await queryRunner.commitTransaction();
        this.logger.log(`Notificación ${mensajeGuardado.id} creada exitosamente.`);

        // Paso 1: Determinar los IDs de los estudiantes destinatarios
        let estudiantesIds: number[] = [];

        if (createDto.enviarATodos) {
            // Si es a todos, buscamos todos los estudiantes activos que tengan consentimiento push
            // Necesitarás inyectar el Repositorio de Estudiantes o usar un servicio para esto
            // Ejemplo conceptual:
            // estudiantesIds = await this.estudianteService.findAllActiveIds();
            this.logger.warn('El envío a TODOS requiere implementar la búsqueda de todos los IDs.');
        } else {
            // Si es por filtros (Carrera/Ciclo) o por selección manual
            if (createDto.estudiantesIds && createDto.estudiantesIds.length > 0) {
                // Caso A: La App envió IDs específicos
                estudiantesIds = createDto.estudiantesIds.map(Number);
            } else {
                // Caso B: La App envió filtros (Carrera/Ciclo)
                // Tienes que buscar qué estudiantes pertenecen a esas carreras/ciclos
                // usando el servicio de Matriculas o Estudiantes.
                // estudiantesIds = await this.estudianteService.findIdsByFilters(createDto.carreraIds, createDto.cicloIds);
                this.logger.warn('El envío por FILTROS requiere buscar los IDs en la tabla Matrículas.');
            }
        }

        // Paso 2: Llamar a la función de envío si hay destinatarios
        if (estudiantesIds.length > 0) {
            // Ejecutamos el envío de forma asíncrona (sin await) para responder rápido a la App
            // O con await si quieres que la App espere a que Firebase confirme
            this.enviarA_FCM(mensajeGuardado, estudiantesIds); 
        } else {
            this.logger.log('No se detectaron destinatarios para envío Push inmediato.');
        }



        return mensajeGuardado;

        } catch (err) {
        this.logger.error('Error durante la transacción, revirtiendo...', err.stack);
        await queryRunner.rollbackTransaction();
        throw new InternalServerErrorException(
            'No se pudo crear la notificación',
            err.message,
        );
        } finally {
        await queryRunner.release();
        }
    }

        /**
     * Método privado para ejecutar el envío a Firebase FCM.
     * Ahora delega la búsqueda de tokens a quien corresponde.
     */
    private async enviarA_FCM(mensaje: Mensaje, destinatariosIds: number[]) {
        this.logger.log(`Iniciando proceso de envío FCM para mensaje ${mensaje.id}...`);

        // 1. Pedir los tokens al experto (DispositivoService)
const tokens = await this.dispositivoService.findActiveTokensByStudentIds(destinatariosIds);

        if (tokens.length === 0) {
            this.logger.warn('No se encontraron dispositivos activos para los destinatarios seleccionados.');
            return;
        }

        // --- CAMBIO AQUÍ: Recargar mensaje para obtener adjuntos ---
        // Usamos mensajeService.findOne porque ya trae la relación 'adjuntos'
        const mensajeCompleto = await this.mensajeService.findOne(mensaje.id);
        
        let cuerpoNotificacion = mensajeCompleto.cuerpo;

        // Si tiene adjuntos, agregamos sus nombres al final del cuerpo
        if (mensajeCompleto.adjuntos && mensajeCompleto.adjuntos.length > 0) {
            const listaNombres = mensajeCompleto.adjuntos
                .map((a) => a.nombreOriginal)
                .join(', ');
            
            // Agregamos un salto de línea y el texto (puedes usar emojis para resaltar)
            cuerpoNotificacion += `\n\n📎 Adjuntos: ${listaNombres}`;
        }

        this.logger.log(`Se encontraron ${tokens.length} tokens para envío.`);

        // 2. Construir el Payload (El mensaje que llega al celular)
        const payload = {
            notification: {
                title: mensajeCompleto.titulo,
                body: cuerpoNotificacion,
            },
            data: {
                mensajeId: mensaje.id.toString(),
                tipo: 'informativo', // Puedes agregar metadatos extra
            }
        };

        // 3. Enviar usando el servicio de infraestructura (FirebaseService)
        try {
            const respuesta = await this.firebaseService.getMessaging().sendEachForMulticast({
                tokens: tokens,
                notification: payload.notification,
                data: payload.data,
            });

            this.logger.log(`Resultado FCM: ${respuesta.successCount} enviados, ${respuesta.failureCount} fallidos.`);
            
            // (Opcional: Aquí podrías iterar 'respuesta.responses' para ver cuáles tokens fallaron
            // y llamar a dispositivoService.deregisterDevice(token) si el error es "NotRegistered")

        } catch (error) {
            this.logger.error('Error crítico enviando a FCM:', error);
        }
    }
}