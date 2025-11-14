import { Module } from '@nestjs/common';
import { PlantillaMensajeService } from './plantilla_mensaje.service';
import { PlantillaMensajeController } from './plantilla_mensaje.controller';

@Module({
  controllers: [PlantillaMensajeController],
  providers: [PlantillaMensajeService],
  exports: [PlantillaMensajeService],
})
export class PlantillaMensajeModule {}
