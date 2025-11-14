import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';

import { CreateEstudianteDto } from '../../../estudiante/dto/create-estudiante.dto';
import { UpdateEstudianteDto } from '../../../estudiante/dto/update-estudiante.dto';

@Controller('api/v1')
export class EstudiantesController {

    // Estudiante

    
    @Post()
    create(@Body() createEstudianteDto: CreateEstudianteDto) {
        return this.estudiantesService.createEstudiante(createEstudianteDto);
    }

    @Get()
    findAll() {
        return this.estudianteService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.estudianteService.findOne(+id);
    }

    @Patch(':id')
    update(@Param('id') id: string, @Body() updateEstudianteDto: UpdateEstudianteDto) {
        return this.estudianteService.update(+id, updateEstudianteDto);
    }

    @Delete(':id')
    remove(@Param('id') id: string) {
        return this.estudianteService.remove(+id);
    }



}