import { Module } from '@nestjs/common';
import { MensajeService } from './mensaje.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Mensaje } from './entities/mensaje.entity';
import { AdjuntoMensaje } from 'src/adjunto_mensaje/entities/adjunto_mensaje.entity';
import { MensajeController } from 'src/api/v1/notificaciones/controllers/mensaje.controller';
import { DespachoMensaje } from 'src/despacho_mensaje/entities/despacho_mensaje.entity';
import { LogEntrega } from 'src/log_entrega/entities/log_entrega.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Mensaje, AdjuntoMensaje, DespachoMensaje, LogEntrega])], // <-- Provee el Repositorio
  controllers: [MensajeController],
  providers: [MensajeService],
  exports: [MensajeService], // <--- Exporta el servicio para la Capa 2
})
export class MensajeModule {}