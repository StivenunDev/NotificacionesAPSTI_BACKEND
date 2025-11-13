import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DestinoMensajeService } from './destino_mensaje.service';
import { CreateDestinoMensajeDto } from './dto/create-destino_mensaje.dto';
import { UpdateDestinoMensajeDto } from './dto/update-destino_mensaje.dto';

@Controller('destino-mensaje')
export class DestinoMensajeController {
  constructor(private readonly destinoMensajeService: DestinoMensajeService) {}

  @Post()
  create(@Body() createDestinoMensajeDto: CreateDestinoMensajeDto) {
    return this.destinoMensajeService.create(createDestinoMensajeDto);
  }

  @Get()
  findAll() {
    return this.destinoMensajeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.destinoMensajeService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDestinoMensajeDto: UpdateDestinoMensajeDto) {
    return this.destinoMensajeService.update(+id, updateDestinoMensajeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.destinoMensajeService.remove(+id);
  }
}
