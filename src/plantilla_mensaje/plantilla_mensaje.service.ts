import { Injectable } from '@nestjs/common';
import { CreatePlantillaMensajeDto } from './dto/create-plantilla_mensaje.dto';
import { UpdatePlantillaMensajeDto } from './dto/update-plantilla_mensaje.dto';

@Injectable()
export class PlantillaMensajeService {
  create(createPlantillaMensajeDto: CreatePlantillaMensajeDto) {
    return 'This action adds a new plantillaMensaje';
  }

  findAll() {
    return `This action returns all plantillaMensaje`;
  }

  findOne(id: number) {
    return `This action returns a #${id} plantillaMensaje`;
  }

  update(id: number, updatePlantillaMensajeDto: UpdatePlantillaMensajeDto) {
    return `This action updates a #${id} plantillaMensaje`;
  }

  remove(id: number) {
    return `This action removes a #${id} plantillaMensaje`;
  }
}
