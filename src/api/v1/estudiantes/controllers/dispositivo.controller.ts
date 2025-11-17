import {
    Controller,
    Post,
    Body,
    ValidationPipe,
    UseGuards,
    Req,
    HttpCode,
    HttpStatus,
} from '@nestjs/common';
import { DispositivoService } from 'src/dispositivo/dispositivo.service';
import { CreateDispositivoDto } from 'src/dispositivo/dto/create-dispositivo.dto';
import { DeregisterDeviceDto } from 'src/dispositivo/dto/deregister-device.dto';

// --- ¡IMPORTANTE! ---
// Asumiremos que crearás un 'AuthGuard' en el futuro.
// import { AuthGuard } from '@nestjs/passport'; // o tu guard JWT personalizado

// Esta interfaz simula el 'request' después de que el AuthGuard lo procesa
interface RequestWithUser extends Request {
    user: {
        id: number; // El ID del estudiante extraído del token JWT
        // ...otros campos del token (email, roles, etc.)
    };
}

@Controller('api/v1/estudiantes/dispositivos')
export class DispositivoController {
    constructor(
        private readonly dispositivoService: DispositivoService,
    ) {}

    /**
     * Endpoint para que la app cliente (móvil/web) registre
     * su token de notificación después de que el usuario inicie sesión.
     *
     * Asume que está protegido por un AuthGuard.
     */
    @Post('registrar')
    @HttpCode(HttpStatus.OK)
    // @UseGuards(AuthGuard('jwt')) // <--- DESCOMENTAR CUANDO TENGAS AUTENTICACIÓN
    async registerDevice(
        // @Req() req: RequestWithUser, // <--- DESCOMENTAR CUANDO TENGAS AUTENTICACIÓN
        @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
        createDispositivoDto: CreateDispositivoDto,
    ) {
        // --- LÍNEA DE PRUEBA (BORRAR DESPUÉS) ---
        // Simula un ID de estudiante. ¡Esto debe ser reemplazado por la autenticación!
        const estudianteId_temporal = 1;
        // --- FIN LÍNEA DE PRUEBA ---

        // const estudianteId = req.user.id; // <--- CÓDIGO REAL CON AUTENTICACIÓN

        return await this.dispositivoService.registerDevice(
        createDispositivoDto,
        estudianteId_temporal, // <--- CAMBIAR POR estudianteId
        );
    }

    /**
     * Endpoint para que la app cliente desactive un token
     * (ej: cuando el usuario cierra sesión).
     */
    @Post('desregistrar')
    @HttpCode(HttpStatus.OK)
    async deregisterDevice(
        @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
        deregisterDeviceDto: DeregisterDeviceDto,
    ) {
        return await this.dispositivoService.deregisterDevice(
        deregisterDeviceDto.token,
        );
    }

    /**
     * NOTA: No hay endpoints GET, PATCH, o DELETE aquí
     * porque esos son para un panel de ADMINISTRADOR.
     * Si un admin necesita ver/borrar dispositivos,
     * se debe crear un controlador separado (ej: /api/v1/admin/dispositivos).
     */
}