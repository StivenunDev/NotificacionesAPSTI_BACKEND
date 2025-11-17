import { Module } from '@nestjs/common';
import { LogEntregaService } from './log_entrega.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { LogEntrega } from './entities/log_entrega.entity';

@Module({
  imports: [TypeOrmModule.forFeature([LogEntrega])], // <-- Provee el Repositorio
  controllers: [],
  providers: [LogEntregaService],
  exports: [LogEntregaService], // <--- Exporta el servicio para la Capa 2
})
export class LogEntregaModule {}