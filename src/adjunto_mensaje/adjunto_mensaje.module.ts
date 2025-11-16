import { Module } from '@nestjs/common';
import { AdjuntoMensajeService } from './adjunto_mensaje.service';
import { AdjuntoMensajeController } from './adjunto_mensaje.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdjuntoMensaje } from './entities/adjunto_mensaje.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AdjuntoMensaje])], // <-- Provee el Repositorio
  controllers: [AdjuntoMensajeController],
  providers: [AdjuntoMensajeService],
  exports: [AdjuntoMensajeService], // <--- Exporta el servicio para la Capa 2
})
export class AdjuntoMensajeModule {}