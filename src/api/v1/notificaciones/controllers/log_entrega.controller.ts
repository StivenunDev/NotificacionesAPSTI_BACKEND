import {
    Controller,
    Get,
    Param,
    // ¡IMPORTANTE! No importamos Post, Body, Patch, Delete
} from '@nestjs/common';
import { LogEntregaService } from 'src/log_entrega/log_entrega.service';

// No se importan los DTOs 'create' o 'update' porque no se usarán

@Controller('api/v1/notificaciones/log-entrega') // Ruta base: /log-entrega
    export class LogEntregaController {
    constructor(private readonly logEntregaService: LogEntregaService) {}

    /**
     * Endpoint de solo lectura para ver todos los logs de entrega.
     * (Para un panel de administrador / auditoría).
     */
    @Get()
    findAll() {
        return this.logEntregaService.findAll();
    }

    /**
     * Endpoint de solo lectura para ver un log de entrega específico.
     * (Para un panel de administrador / auditoría).
     */
    @Get(':id')
    findOne(@Param('id') id: string) {
        // No usamos ParseIntPipe, ya que el ID en la entidad
        // es un 'bigint', que mapeamos a 'string' en TypeORM.
        return this.logEntregaService.findOne(id);
    }

    // -----------------------------------------------------------------
    // ¡ADVERTENCIA DE ARQUITECTURA!
    //
    // No implementamos @Post(), @Patch(), o @Delete() aquí.
    //
    // 1. @Post() (Crear): Los logs solo deben ser creados
    //    INTERNAMENTE por el "Worker" de envío.
    //
    // 2. @Patch() (Actualizar): Los logs son inmutables.
    //    Un log es un registro de un evento que ya pasó.
    //
    // 3. @Delete() (Borrar): ¡Nunca se deben borrar los logs!
    //    Son el registro de auditoría más importante del sistema.
    //
    // Exponer estos métodos sería un grave riesgo de seguridad
    // y de integridad de datos.
    // -----------------------------------------------------------------
}