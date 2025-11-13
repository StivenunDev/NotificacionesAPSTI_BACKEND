import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { DespachoMensajeService } from './despacho_mensaje.service';
import { CreateDespachoMensajeDto } from './dto/create-despacho_mensaje.dto';
import { UpdateDespachoMensajeDto } from './dto/update-despacho_mensaje.dto';

@Controller('despacho-mensaje')
export class DespachoMensajeController {
  constructor(private readonly despachoMensajeService: DespachoMensajeService) {}

  @Post()
  create(@Body() createDespachoMensajeDto: CreateDespachoMensajeDto) {
    return this.despachoMensajeService.create(createDespachoMensajeDto);
  }

  @Get()
  findAll() {
    return this.despachoMensajeService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.despachoMensajeService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateDespachoMensajeDto: UpdateDespachoMensajeDto) {
    return this.despachoMensajeService.update(+id, updateDespachoMensajeDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.despachoMensajeService.remove(+id);
  }
}
