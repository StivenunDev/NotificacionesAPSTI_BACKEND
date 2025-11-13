import { Controller, Get, Post, Body, Patch, Param, Delete } from '@nestjs/common';
import { LogEntregaService } from './log_entrega.service';
import { CreateLogEntregaDto } from './dto/create-log_entrega.dto';
import { UpdateLogEntregaDto } from './dto/update-log_entrega.dto';

@Controller('log-entrega')
export class LogEntregaController {
  constructor(private readonly logEntregaService: LogEntregaService) {}

  @Post()
  create(@Body() createLogEntregaDto: CreateLogEntregaDto) {
    return this.logEntregaService.create(createLogEntregaDto);
  }

  @Get()
  findAll() {
    return this.logEntregaService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.logEntregaService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateLogEntregaDto: UpdateLogEntregaDto) {
    return this.logEntregaService.update(+id, updateLogEntregaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.logEntregaService.remove(+id);
  }
}
