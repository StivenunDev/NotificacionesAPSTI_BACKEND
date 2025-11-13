import { Injectable } from '@nestjs/common';
import { CreateAdjuntoMensajeDto } from './dto/create-adjunto_mensaje.dto';
import { UpdateAdjuntoMensajeDto } from './dto/update-adjunto_mensaje.dto';

@Injectable()
export class AdjuntoMensajeService {
  create(createAdjuntoMensajeDto: CreateAdjuntoMensajeDto) {
    return 'This action adds a new adjuntoMensaje';
  }

  findAll() {
    return `This action returns all adjuntoMensaje`;
  }

  findOne(id: number) {
    return `This action returns a #${id} adjuntoMensaje`;
  }

  update(id: number, updateAdjuntoMensajeDto: UpdateAdjuntoMensajeDto) {
    return `This action updates a #${id} adjuntoMensaje`;
  }

  remove(id: number) {
    return `This action removes a #${id} adjuntoMensaje`;
  }
}
