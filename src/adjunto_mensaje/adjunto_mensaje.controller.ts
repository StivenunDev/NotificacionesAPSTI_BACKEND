import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { AdjuntoMensajeService } from './adjunto_mensaje.service';
import { CreateAdjuntoMensajeDto } from './dto/create-adjunto_mensaje.dto';
import { UpdateAdjuntoMensajeDto } from './dto/update-adjunto_mensaje.dto';

@Controller('adjunto-mensaje')
export class AdjuntoMensajeController {
  constructor(private readonly adjuntoMensajeService: AdjuntoMensajeService) {}

  @Post()
  create(@Body() createAdjuntoMensajeDto: CreateAdjuntoMensajeDto) {
    return this.adjuntoMensajeService.create(createAdjuntoMensajeDto);
  }

  @Get()
  findAll() {
    return this.adjuntoMensajeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.adjuntoMensajeService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateAdjuntoMensajeDto: UpdateAdjuntoMensajeDto) {
    return this.adjuntoMensajeService.update(+id, updateAdjuntoMensajeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.adjuntoMensajeService.remove(+id);
  }
}
