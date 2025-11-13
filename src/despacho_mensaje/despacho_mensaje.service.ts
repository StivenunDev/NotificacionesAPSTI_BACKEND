import { Injectable } from '@nestjs/common';
import { CreateDespachoMensajeDto } from './dto/create-despacho_mensaje.dto';
import { UpdateDespachoMensajeDto } from './dto/update-despacho_mensaje.dto';

@Injectable()
export class DespachoMensajeService {
  create(createDespachoMensajeDto: CreateDespachoMensajeDto) {
    return 'This action adds a new despachoMensaje';
  }

  findAll() {
    return `This action returns all despachoMensaje`;
  }

  findOne(id: number) {
    return `This action returns a #${id} despachoMensaje`;
  }

  update(id: number, updateDespachoMensajeDto: UpdateDespachoMensajeDto) {
    return `This action updates a #${id} despachoMensaje`;
  }

  remove(id: number) {
    return `This action removes a #${id} despachoMensaje`;
  }
}
