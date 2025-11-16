import { Module } from '@nestjs/common';
import { DestinoMensajeService } from './destino_mensaje.service';
import { DestinoMensajeController } from './destino_mensaje.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DestinoMensaje } from './entities/destino_mensaje.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DestinoMensaje])],
  controllers: [DestinoMensajeController],
  providers: [DestinoMensajeService],
  exports: [DestinoMensajeService],
})
export class DestinoMensajeModule {}
