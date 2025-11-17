import { Module } from '@nestjs/common';
import { EstudiantesService } from './estudiantes.service';

// Módulos Base (Capa 1)
import { EstudianteModule } from 'src/estudiante/estudiante.module';
import { MatriculaModule } from 'src/matricula/matricula.module';
import { CarreraModule } from 'src/carrera/carrera.module';
import { CicloModule } from 'src/ciclo/ciclo.module';
import { DispositivoModule } from 'src/dispositivo/dispositivo.module';

// Controladores de este Dominio (Capa 2)
import { EstudianteController } from './controllers/estudiante.controller'; // <-- El que acabamos de crear
import { CarreraController } from './controllers/carrera.controller';
import { CicloController } from './controllers/ciclo.controller';
import { MatriculaController } from './controllers/matricula.controller';
import { DispositivoController } from './controllers/dispositivo.controller';
import { EstudiantesController } from './estudiantes.controller';

@Module({
    imports: [
        EstudianteModule,
        MatriculaModule,
        CarreraModule,
        CicloModule,
        DispositivoModule,
    ],
    controllers: [
        EstudianteController, // <--- Declarado aquí
        EstudiantesController,
        CarreraController,
        CicloController,
        MatriculaController,
        DispositivoController,
    ],
    providers: [
        EstudiantesService, // El servicio orquestador
    ],
})
export class EstudiantesModule {}