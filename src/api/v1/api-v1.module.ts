// src/api/v1/api-v1.module.ts
import { Module } from '@nestjs/common';
import { EstudianteModule } from 'src/estudiante/estudiante.module';
import { CarreraModule } from 'src/carrera/carrera.module';
import { CicloModule } from 'src/ciclo/ciclo.module';
import { MatriculaModule } from 'src/matricula/matricula.module';
import { DispositivoModule } from 'src/dispositivo/dispositivo.module';
import { PlantillaMensajeModule } from 'src/plantilla_mensaje/plantilla_mensaje.module';
import { MensajeModule } from 'src/mensaje/mensaje.module';
import { AdjuntoMensajeModule } from 'src/adjunto_mensaje/adjunto_mensaje.module';
import { DestinoMensajeModule } from 'src/destino_mensaje/destino_mensaje.module';
import { DespachoMensajeModule } from 'src/despacho_mensaje/despacho_mensaje.module';
import { LogEntregaModule } from 'src/log_entrega/log_entrega.module';
import { DespachoService } from './despacho/despacho.service';
import { EstudiantesService } from './estudiantes/estudiantes.service';
import { MensajesService } from './mensajes/mensajes.service';
import { NotificacionesServices } from './notificaciones/notificaciones.service';



@Module({

    imports: [
    EstudianteModule,
    CarreraModule,
    CicloModule,
    MatriculaModule,
    DispositivoModule,
    PlantillaMensajeModule,
    MensajeModule,
    AdjuntoMensajeModule,
    DestinoMensajeModule,
    DespachoMensajeModule,
    LogEntregaModule,
    ],
    controllers: [],
    providers: [
        DespachoService,
        EstudiantesService,
        MensajesService,
        NotificacionesServices,
    ],
})
export class ApiV1Module {}