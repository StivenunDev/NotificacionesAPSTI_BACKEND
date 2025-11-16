import { Module } from '@nestjs/common';
import { CicloService } from './ciclo.service';
import { CicloController } from './ciclo.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Ciclo } from './entities/ciclo.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Ciclo])], // <-- Provee el Repositorio
  controllers: [CicloController],
  providers: [CicloService],
  exports: [CicloService], // <--- Exporta el servicio para la Capa 2
})
export class CicloModule {}