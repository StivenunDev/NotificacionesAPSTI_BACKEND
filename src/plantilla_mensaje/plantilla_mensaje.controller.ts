import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { PlantillaMensajeService } from './plantilla_mensaje.service';
import { CreatePlantillaMensajeDto } from './dto/create-plantilla_mensaje.dto';
import { UpdatePlantillaMensajeDto } from './dto/update-plantilla_mensaje.dto';

@Controller('plantilla-mensaje')
export class PlantillaMensajeController {
  constructor(private readonly plantillaMensajeService: PlantillaMensajeService) {}

  @Post()
  create(@Body() createPlantillaMensajeDto: CreatePlantillaMensajeDto) {
    return this.plantillaMensajeService.create(createPlantillaMensajeDto);
  }

  @Get()
  findAll() {
    return this.plantillaMensajeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.plantillaMensajeService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updatePlantillaMensajeDto: UpdatePlantillaMensajeDto) {
    return this.plantillaMensajeService.update(+id, updatePlantillaMensajeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.plantillaMensajeService.remove(+id);
  }
}
