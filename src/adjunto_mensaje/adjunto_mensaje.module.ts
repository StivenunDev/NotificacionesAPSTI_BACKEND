import { Module } from '@nestjs/common';
import { AdjuntoMensajeService } from './adjunto_mensaje.service';
import { AdjuntoMensajeController } from './adjunto_mensaje.controller';

@Module({
  controllers: [AdjuntoMensajeController],
  providers: [AdjuntoMensajeService],
  exports: [AdjuntoMensajeService],
})
export class AdjuntoMensajeModule {}
