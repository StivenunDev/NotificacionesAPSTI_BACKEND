import { Module } from '@nestjs/common';
import { DespachoMensajeService } from './despacho_mensaje.service';
import { DespachoMensajeController } from './despacho_mensaje.controller';

@Module({
  controllers: [DespachoMensajeController],
  providers: [DespachoMensajeService],
  exports: [DespachoMensajeService],
})
export class DespachoMensajeModule {}
