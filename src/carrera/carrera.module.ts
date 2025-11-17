import { Module } from '@nestjs/common';
import { CarreraService } from './carrera.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Carrera } from './entities/carrera.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Carrera])],
  controllers: [],
  providers: [CarreraService],
  exports: [CarreraService]
})
export class CarreraModule {}
