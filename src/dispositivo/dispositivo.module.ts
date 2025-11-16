import { Module } from '@nestjs/common';
import { DispositivoService } from './dispositivo.service';
import { DispositivoController } from './dispositivo.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Dispositivo } from './entities/dispositivo.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Dispositivo])], // <-- Provee el Repositorio
  controllers: [DispositivoController],
  providers: [DispositivoService],
  exports: [DispositivoService], // <--- Exporta el servicio para la Capa 2
})
export class DispositivoModule {}