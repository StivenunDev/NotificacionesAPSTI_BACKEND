import { Injectable } from '@nestjs/common';
import { CreateLogEntregaDto } from './dto/create-log_entrega.dto';
import { UpdateLogEntregaDto } from './dto/update-log_entrega.dto';

@Injectable()
export class LogEntregaService {
  create(createLogEntregaDto: CreateLogEntregaDto) {
    return 'This action adds a new logEntrega';
  }

  findAll() {
    return `This action returns all logEntrega`;
  }

  findOne(id: number) {
    return `This action returns a #${id} logEntrega`;
  }

  update(id: number, updateLogEntregaDto: UpdateLogEntregaDto) {
    return `This action updates a #${id} logEntrega`;
  }

  remove(id: number) {
    return `This action removes a #${id} logEntrega`;
  }
}
