import { Module } from '@nestjs/common';
import { DestinoMensajeService } from './destino_mensaje.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DestinoMensaje } from './entities/destino_mensaje.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DestinoMensaje])],
  controllers: [],
  providers: [DestinoMensajeService],
  exports: [DestinoMensajeService],
})
export class DestinoMensajeModule {}
