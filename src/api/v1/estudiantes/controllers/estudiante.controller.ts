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

// ✅ Servicio orquestador (Capa 2 - funcionalidad)
import { EstudiantesService } from '../estudiantes.service';
import { CreateEstudianteDto } from 'src/estudiante/dto/create-estudiante.dto';
import { UpdateEstudianteDto } from 'src/estudiante/dto/update-estudiante.dto';

// ✅ DTOs desde la capa de dominio (recursos)


@Controller('api/v1/estudiantes')
export class EstudianteController {
    constructor(
        private readonly estudiantesService: EstudiantesService,
    ) {}

    /**
     * Endpoint para crear un nuevo estudiante.
     * Ruta: POST /estudiantes
     */
    @Post()
    @HttpCode(HttpStatus.CREATED)
    async create(
        @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
        createEstudianteDto: CreateEstudianteDto,
    ) {
        return await this.estudiantesService.create(createEstudianteDto);
    }

    /**
     * Endpoint para obtener todos los estudiantes.
     * Ruta: GET /estudiantes
     */
    @Get()
    async findAll() {
        return await this.estudiantesService.findAll();
    }

    /**
     * Endpoint para obtener un estudiante por ID.
     * Ruta: GET /estudiantes/:id
     */
    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {
        return await this.estudiantesService.findOne(id);
    }

    /**
     * Endpoint para actualizar un estudiante por ID.
     * Ruta: PATCH /estudiantes/:id
     */
    @Patch(':id')
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
        updateEstudianteDto: UpdateEstudianteDto,
    ) {
        return await this.estudiantesService.update(id, updateEstudianteDto);
    }

    /**
     * Endpoint para eliminar un estudiante por ID.
     * Ruta: DELETE /estudiantes/:id
     */
    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    async remove(@Param('id', ParseIntPipe) id: number) {
        await this.estudiantesService.remove(id);
        // ✅ Sin return: 204 No Content no debe tener cuerpo
    }
}