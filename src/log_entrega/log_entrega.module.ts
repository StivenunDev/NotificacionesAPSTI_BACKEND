import { Module } from '@nestjs/common';
import { LogEntregaService } from './log_entrega.service';
import { LogEntregaController } from './log_entrega.controller';

@Module({
  controllers: [LogEntregaController],
  providers: [LogEntregaService],
  exports : [LogEntregaService],
})
export class LogEntregaModule {}
