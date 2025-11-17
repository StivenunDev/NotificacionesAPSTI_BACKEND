import { Module } from '@nestjs/common';
import { AdminModule } from 'src/admin/admin.module'; // Importar el módulo base
import { AdminController } from './controllers/admin.controller';

@Module({
    imports: [AdminModule],
    controllers: [AdminController],
})
export class AdminApiModule {}