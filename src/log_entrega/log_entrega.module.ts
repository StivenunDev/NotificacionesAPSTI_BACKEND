import { Module } from '@nestjs/common';
import { LogEntregaService } from './log_entrega.service';
import { LogEntregaController } from './log_entrega.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LogEntrega } from './entities/log_entrega.entity';

@Module({
  imports: [TypeOrmModule.forFeature([LogEntrega])], // <-- Provee el Repositorio
  controllers: [LogEntregaController],
  providers: [LogEntregaService],
  exports: [LogEntregaService], // <--- Exporta el servicio para la Capa 2
})
export class LogEntregaModule {}