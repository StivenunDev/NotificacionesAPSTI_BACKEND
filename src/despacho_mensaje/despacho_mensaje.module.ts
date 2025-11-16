import { Module } from '@nestjs/common';
import { DespachoMensajeService } from './despacho_mensaje.service';
import { DespachoMensajeController } from './despacho_mensaje.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { DespachoMensaje } from './entities/despacho_mensaje.entity';

@Module({
  imports: [TypeOrmModule.forFeature([DespachoMensaje])], // <-- Provee el Repositorio
  controllers: [DespachoMensajeController],
  providers: [DespachoMensajeService],
  exports: [DespachoMensajeService], // <--- Exporta el servicio para la Capa 2
})
export class DespachoMensajeModule {}