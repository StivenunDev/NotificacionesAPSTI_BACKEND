import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { AdminService } from './admin.service';
// import { AdminController } from './admin.controller'; // Opcional si usas solo API v1
import { Admin } from './entities/admin.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Admin])],
  controllers: [], // Puedes dejarlo vacío si usas el controller de v1
  providers: [AdminService],
  exports: [AdminService], // Exportar para usar en Auth y API v1
})
export class AdminModule {}