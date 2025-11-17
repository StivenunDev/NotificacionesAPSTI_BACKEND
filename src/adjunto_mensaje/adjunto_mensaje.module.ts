import { Module } from '@nestjs/common';
import { AdjuntoMensajeService } from './adjunto_mensaje.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdjuntoMensaje } from './entities/adjunto_mensaje.entity';

@Module({
  imports: [TypeOrmModule.forFeature([AdjuntoMensaje])], // <-- Provee el Repositorio
  controllers: [],
  providers: [AdjuntoMensajeService],
  exports: [AdjuntoMensajeService], // <--- Exporta el servicio para la Capa 2
})
export class AdjuntoMensajeModule {}