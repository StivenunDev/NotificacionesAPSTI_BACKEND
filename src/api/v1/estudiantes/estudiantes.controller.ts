import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    ValidationPipe,
    ParseIntPipe,
    HttpCode,
    HttpStatus,
  UseGuards, // Importante para la seguridad futura
  Req, // Importante para la seguridad futura
} from '@nestjs/common';
import { EstudiantesService } from './estudiantes.service';

// --- DTOs de Capa 1 (Base) ---
import { CreateEstudianteDto } from 'src/estudiante/dto/create-estudiante.dto';
import { UpdateEstudianteDto } from 'src/estudiante/dto/update-estudiante.dto';
import { CreateMatriculaDto } from 'src/matricula/dto/create-matricula.dto';
import { CreateDispositivoDto } from 'src/dispositivo/dto/create-dispositivo.dto';
import { DeregisterDeviceDto } from 'src/dispositivo/dto/deregister-device.dto';

// Interfaz simulada para autenticación
// Reemplazar con tu implementación real de AuthGuard
interface RequestWithUser extends Request {
    user: {
        id: number; // El ID del estudiante extraído del token JWT
    };
}

@Controller('api/v1/estudiantes')
export class EstudiantesController {
    constructor(
        // Inyecta el servicio de Capa 2 (Orquestador)
        private readonly estudiantesService: EstudiantesService,
    ) {}

    
    // --- Métodos de Orquestación (Funcionalidad) ---

    /**
     * Endpoint para matricular a un estudiante (Admin)
     * Ruta: POST /api/v1/estudiantes/:id/matricula
     */
    @Post(':id/matricula')
    @HttpCode(HttpStatus.CREATED)
    // @UseGuards(AdminAuthGuard) // <-- Proteger esta ruta
    createMatricula(
        @Param('id', ParseIntPipe) id: number,
        @Body(new ValidationPipe()) createMatriculaDto: CreateMatriculaDto,
    ) {
        // Llama al servicio orquestador, que valida los IDs
        return this.estudiantesService.createMatricula(id, createMatriculaDto);
    }

    /**
     * Endpoint para que un ESTUDIANTE (logueado) registre su dispositivo
     * Ruta: POST /api/v1/estudiantes/registrar-dispositivo
     */
    @Post('registrar-dispositivo')
    @HttpCode(HttpStatus.OK)
    // @UseGuards(JwtAuthGuard) // <-- ¡PROTEGER ESTA RUTA!
    registerDevice(
        // @Req() req: RequestWithUser, // <-- Descomentar con Auth
        @Body(new ValidationPipe()) createDispositivoDto: CreateDispositivoDto,
    ) {
        // --- LÍNEA DE PRUEBA (BORRAR DESPUÉS) ---
        const estudianteId_temporal = 1;
        // --- FIN LÍNEA DE PRUEBA ---

        // const estudianteId = req.user.id; // <-- Usar esto con Auth
        return this.estudiantesService.registerDevice(
        estudianteId_temporal,
        createDispositivoDto,
        );
    }

    /**
     * Endpoint para que un ESTUDIANTE (logueado) desregistre su dispositivo
     * Ruta: POST /api/v1/estudiantes/desregistrar-dispositivo
     */
    @Post('desregistrar-dispositivo')
    @HttpCode(HttpStatus.OK)
    // @UseGuards(JwtAuthGuard) // <-- Proteger esta ruta
    deregisterDevice(
        @Body(new ValidationPipe()) deregisterDeviceDto: DeregisterDeviceDto,
    ) {
        return this.estudiantesService.deregisterDevice(
        deregisterDeviceDto.token,
        );
    }
}