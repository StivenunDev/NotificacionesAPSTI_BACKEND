import { Module } from '@nestjs/common';
import { NotificacionesService } from './notificaciones.service';
import { NotificacionesController } from './notificaciones.controller';

// --- CONTROLADORES DE RECURSOS ---

// --- MÓDULOS BASE (CAPA 1) ---
import { MensajeModule } from 'src/mensaje/mensaje.module';
import { PlantillaMensajeModule } from 'src/plantilla_mensaje/plantilla_mensaje.module';
import { AdjuntoMensajeModule } from 'src/adjunto_mensaje/adjunto_mensaje.module';
import { DestinoMensajeModule } from 'src/destino_mensaje/destino_mensaje.module';
import { DespachoMensajeModule } from 'src/despacho_mensaje/despacho_mensaje.module';
import { LogEntregaModule } from 'src/log_entrega/log_entrega.module';
import { TypeOrmModule } from '@nestjs/typeorm'; // Necesario para el DataSource
import { MensajeController } from './controllers/mensaje.controller';
import { PlantillaMensajeController } from './controllers/plantilla-mensaje.controller';
import { AdjuntoMensajeController } from './controllers/adjunto_mensaje.controller';
import { DestinoMensajeController } from './controllers/destino_mensaje.controller';
import { DespachoMensajeController } from './controllers/despacho_mensaje.controller';
import { LogEntregaController } from './controllers/log_entrega.controller';
import { DispositivoModule } from 'src/dispositivo/dispositivo.module';

@Module({
    imports: [
        TypeOrmModule.forFeature([]), // Para que el DataSource pueda ser inyectado
        // Importamos todos los módulos base (Capa 1)
        // para tener acceso a sus servicios
        MensajeModule,
        PlantillaMensajeModule,
        AdjuntoMensajeModule,
        DestinoMensajeModule,
        DespachoMensajeModule,
        LogEntregaModule,
        DispositivoModule,
    ],
    controllers: [
        // El controlador principal de orquestación
        NotificacionesController,
        // Todos los controladores de CRUD
        MensajeController,
        PlantillaMensajeController,
        AdjuntoMensajeController,
        DestinoMensajeController,
        DespachoMensajeController,
        LogEntregaController,
    ],
    providers: [
        // El servicio principal de orquestación
        NotificacionesService,
    ],
})
export class NotificacionesModule {}