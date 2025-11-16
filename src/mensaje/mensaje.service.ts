import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateMensajeDto } from './dto/create-mensaje.dto';
import { UpdateMensajeDto } from './dto/update-mensaje.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Mensaje } from './entities/mensaje.entity';
import { Repository } from 'typeorm';

@Injectable()
export class MensajeService {
  constructor(
    @InjectRepository(Mensaje)
    private readonly mensajeRepository: Repository<Mensaje>,
  ) {}

  /**
   * Crea un 'Mensaje' (generalmente en estado 'borrador').
   * NOTA: El servicio 'NotificacionesService' (Capa 2)
   * también llamará a este método para crear el mensaje
   * como parte de la transacción de envío.
   */
  async create(createMensajeDto: CreateMensajeDto): Promise<Mensaje> {
    const mensaje = this.mensajeRepository.create(createMensajeDto);
    return this.mensajeRepository.save(mensaje);
  }

  findAll(): Promise<Mensaje[]> {
    return this.mensajeRepository.find({
      relations: ['plantilla', 'adjuntos', 'despachos'],
    });
  }

  async findOne(id: number): Promise<Mensaje> {
    const mensaje = await this.mensajeRepository.findOne({
      where: { id },
      relations: ['plantilla', 'adjuntos', 'despachos', 'destinos'],
    });

    if (!mensaje) {
      throw new NotFoundException(`Mensaje con ID ${id} no encontrado`);
    }
    return mensaje;
  }

  async update(
    id: number,
    updateMensajeDto: UpdateMensajeDto,
  ): Promise<Mensaje> {
    const mensaje = await this.mensajeRepository.preload({
      id,
      ...updateMensajeDto,
    });

    if (!mensaje) {
      throw new NotFoundException(`Mensaje con ID ${id} no encontrado`);
    }

    return this.mensajeRepository.save(mensaje);
  }

  async remove(id: number) {
    const mensaje = await this.findOne(id);
    // Gracias a 'ON DELETE CASCADE' en la BD,
    // al borrar el mensaje, se borrarán en cascada
    // sus 'adjuntos', 'despachos' y 'destinos' asociados.
    await this.mensajeRepository.remove(mensaje);
    return { message: `Mensaje con ID ${id} eliminado` };
  }
}