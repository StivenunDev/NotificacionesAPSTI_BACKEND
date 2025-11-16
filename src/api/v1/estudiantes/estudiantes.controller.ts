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
} from '@nestjs/common';
import { EstudiantesService } from './estudiantes.service';
import { CreateEstudianteDto } from 'src/estudiante/dto/create-estudiante.dto';
import { UpdateEstudianteDto } from 'src/estudiante/dto/update-estudiante.dto';
import { CreateMatriculaDto } from 'src/matricula/dto/create-matricula.dto';
// NOTA: El CreateDispositivoDto no se usa aquí por seguridad.
// Se usará en su propio DispositivoController.

@Controller('api/v1/estudiantes')
export class EstudiantesController {
    constructor(
        // Inyecta el servicio de Capa 2 (Funcionalidad)
        private readonly estudiantesService: EstudiantesService,
    ) {}

    // --- Métodos CRUD para Estudiantes ---

    @Post()
    @HttpCode(HttpStatus.CREATED)
    create(
        @Body(new ValidationPipe()) createEstudianteDto: CreateEstudianteDto,
    ) {
        // Llama al servicio de Capa 2, que a su vez llama al de Capa 1
        return this.estudiantesService.create(createEstudianteDto);
    }

    @Get()
    findAll() {
        return this.estudiantesService.findAll();
    }

    @Get(':id')
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.estudiantesService.findOne(id);
    }

    @Patch(':id')
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body(new ValidationPipe()) updateEstudianteDto: UpdateEstudianteDto,
    ) {
        return this.estudiantesService.update(id, updateEstudianteDto);
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.estudiantesService.remove(id);
    }

    // --- Métodos de Orquestación (Funcionalidad) ---

    /**
     * Endpoint para matricular a un estudiante existente.
     * Llama al método de orquestación en el servicio de Capa 2.
     * Ruta: POST /api/v1/estudiantes/:id/matricula
     */
    @Post(':id/matricula')
    @HttpCode(HttpStatus.CREATED)
    createMatricula(
        @Param('id', ParseIntPipe) id: number,
        @Body(new ValidationPipe()) createMatriculaDto: CreateMatriculaDto,
    ) {
        return this.estudiantesService.createMatricula(id, createMatriculaDto);
    }

    /**
     * NOTA DE ARQUITECTURA:
     * El registro de dispositivos (registerDevice) NO se coloca aquí.
     *
     * ¿Por qué? Por seguridad.
     *
     * Este controlador es para un ADMIN (que puede ver /:id/).
     * El registro de dispositivos lo hará el ESTUDIANTE desde la app.
     *
     * Por lo tanto, crearás un 'DispositivoController' (ej: en 'api/v1/dispositivos')
     * que esté protegido por AUTENTICACIÓN. Ese controlador obtendrá el 'estudianteId'
     * del token JWT (del usuario logueado), no de un parámetro ':id' en la URL.
     */
}