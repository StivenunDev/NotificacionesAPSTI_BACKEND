import { Module } from '@nestjs/common';
import { DestinoMensajeService } from './destino_mensaje.service';
import { DestinoMensajeController } from './destino_mensaje.controller';

@Module({
  controllers: [DestinoMensajeController],
  providers: [DestinoMensajeService],
  exports: [DestinoMensajeService],
})
export class DestinoMensajeModule {}
