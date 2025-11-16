import { Module } from '@nestjs/common';
import { MatriculaService } from './matricula.service';
import { MatriculaController } from './matricula.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Matricula } from './entities/matricula.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Matricula])], // <-- Provee el Repositorio
  controllers: [MatriculaController],
  providers: [MatriculaService],
  exports: [MatriculaService], // <--- Exporta el servicio para la Capa 2
})
export class MatriculaModule {}