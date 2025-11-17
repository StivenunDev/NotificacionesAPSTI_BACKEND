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
import { CreateMatriculaDto } from 'src/matricula/dto/create-matricula.dto';
import { UpdateMatriculaDto } from 'src/matricula/dto/update-matricula.dto';
import { MatriculaService } from 'src/matricula/matricula.service';


@Controller('api/v1/estudiantes/matriculas')
export class MatriculaController {
    constructor(
        private readonly matriculaService: MatriculaService,
    ) {}

    /**
     * Crea una matrícula (método administrativo).
     * La lógica de validación de IDs (estudiante, carrera)
     * debe estar en el servicio de orquestación (ej: EstudiantesService).
     * Este es un create "directo".
     */
    @Post()
    @HttpCode(HttpStatus.CREATED)
    async create(
        @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
        createMatriculaDto: CreateMatriculaDto,
    ) {
        return await this.matriculaService.create(createMatriculaDto);
    }

    /**
     * Obtiene una lista de todas las matrículas del sistema.
     */
    @Get()
    async findAll() {
        return await this.matriculaService.findAll();
    }

    /**
     * Obtiene una matrícula específica por su ID.
     */
    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {
        return await this.matriculaService.findOne(id);
    }

    /**
     * Actualiza una matrícula (ej: para cambiar su estado a 'inactivo').
     */
    @Patch(':id')
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
        updateMatriculaDto: UpdateMatriculaDto,
    ) {
        return await this.matriculaService.update(id, updateMatriculaDto);
    }

    /**
     * Elimina una matrícula específica.
     */
    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    async remove(@Param('id', ParseIntPipe) id: number) {
        await this.matriculaService.remove(id);
        // ✅ Sin return: 204 No Content no debe tener cuerpo
    }
}