import { Module } from '@nestjs/common';
import { EstudiantesService } from './estudiantes.service';
import { EstudiantesController } from './estudiantes.controller';

// 1. Importar todos los MÓDULOS BASE (Capa 1) que esta funcionalidad necesita
import { EstudianteModule } from 'src/estudiante/estudiante.module';
import { MatriculaModule } from 'src/matricula/matricula.module';
import { CarreraModule } from 'src/carrera/carrera.module';
import { CicloModule } from 'src/ciclo/ciclo.module';
import { DispositivoModule } from 'src/dispositivo/dispositivo.module';
import { MatriculaController } from './controllers/matricula.controller';
import { CarreraController } from './controllers/carrera.controller';
import { CicloController } from './controllers/ciclo.controller';
import { DispositivoController } from './controllers/dispositivo.controller';

@Module({
    imports: [
        // 2. Incluirlos aquí para tener acceso a sus servicios exportados
        EstudianteModule,
        MatriculaModule,
        CarreraModule,
        CicloModule,
        DispositivoModule,
    ],
    controllers: [EstudiantesController],
    providers: [
        EstudiantesService,
        MatriculaController,
        CarreraController,
        CicloController,
        DispositivoController,
    ],
    // No necesitamos 'exports' aquí, porque este es el módulo final de la API
})
export class EstudiantesModule {}