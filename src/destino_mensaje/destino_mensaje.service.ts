import { Injectable } from '@nestjs/common';
import { CreateDestinoMensajeDto } from './dto/create-destino_mensaje.dto';
import { UpdateDestinoMensajeDto } from './dto/update-destino_mensaje.dto';

@Injectable()
export class DestinoMensajeService {
  create(createDestinoMensajeDto: CreateDestinoMensajeDto) {
    return 'This action adds a new destinoMensaje';
  }

  findAll() {
    return `This action returns all destinoMensaje`;
  }

  findOne(id: number) {
    return `This action returns a #${id} destinoMensaje`;
  }

  update(id: number, updateDestinoMensajeDto: UpdateDestinoMensajeDto) {
    return `This action updates a #${id} destinoMensaje`;
  }

  remove(id: number) {
    return `This action removes a #${id} destinoMensaje`;
  }
}
