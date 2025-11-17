import { Module } from '@nestjs/common';
import { MensajeService } from './mensaje.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mensaje } from './entities/mensaje.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Mensaje])], // <-- Provee el Repositorio
  controllers: [],
  providers: [MensajeService],
  exports: [MensajeService], // <--- Exporta el servicio para la Capa 2
})
export class MensajeModule {}