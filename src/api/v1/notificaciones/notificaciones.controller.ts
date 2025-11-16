import {
    Controller,
    Post,
    Body,
    ValidationPipe,
    HttpCode,
    HttpStatus,
} from '@nestjs/common';
import { NotificacionesService } from './notificaciones.service';
import { CreateNotificationDto } from './dto/create-notification.dto';


@Controller('api/v1/notificaciones')
export class NotificacionesController {
    constructor(
        // Inyecta el servicio Orquestador (Capa 2)
        private readonly notificacionesService: NotificacionesService,
    ) {}

    /**
     * Endpoint principal para crear y programar una nueva notificación.
     * Recibe el DTO compuesto y lo pasa al servicio orquestador
     * para que se ejecute la transacción.
     */
    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(
        @Body(new ValidationPipe()) createNotificationDto: CreateNotificationDto,
    ) {
        // Llama al servicio orquestador que escribimos,
        // el cual maneja la transacción de Mensaje, Despacho y Destinos.
        return this.notificacionesService.createNotification(
        createNotificationDto,
        );
    }

    // NOTA: No hay @Get, @Patch, o @Delete aquí,
    // porque "Notificación" es un PROCESO (un POST), no un RECURSO CRUD.
    // El CRUD de los 'mensajes' o 'despachos' irá en sus propios controladores.
}