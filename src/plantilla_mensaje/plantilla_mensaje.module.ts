import { Module } from '@nestjs/common';
import { PlantillaMensajeService } from './plantilla_mensaje.service';
import { PlantillaMensajeController } from './plantilla_mensaje.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PlantillaMensaje } from './entities/plantilla_mensaje.entity';

@Module({
  imports: [TypeOrmModule.forFeature([PlantillaMensaje])], // <-- Provee el Repositorio
  controllers: [PlantillaMensajeController],
  providers: [PlantillaMensajeService],
  exports: [PlantillaMensajeService], // <--- Exporta el servicio para la Capa 2
})
export class PlantillaMensajeModule {}