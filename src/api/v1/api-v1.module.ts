
import { Module } from '@nestjs/common';
import { EstudiantesModule } from './estudiantes/estudiantes.module'; 
import { NotificacionesModule } from './notificaciones/notificaciones.module';
import { AdminApiModule } from './admins/admins.module';

@Module({
    imports: [
        EstudiantesModule,
        NotificacionesModule,
        AdminApiModule
    ],
    controllers: [],
    providers: [], 
})
export class ApiV1Module {}