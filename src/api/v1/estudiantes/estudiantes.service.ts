// src/api/v1/api-v1.service.ts
import { Injectable } from '@nestjs/common';
import { CarreraService } from 'src/carrera/carrera.service';
import { CicloService } from 'src/ciclo/ciclo.service';
import { EstudianteService } from 'src/estudiante/estudiante.service';
import { MatriculaService } from 'src/matricula/matricula.service';


@Injectable()
export class EstudiantesService {
    constructor(
        private readonly carreraService: CarreraService,
        private readonly cicloService : CicloService,
        private readonly estudianteService : EstudianteService,
        private readonly matriculaService: MatriculaService,
    ){}


  // Delegación simple
    findAllEstudiantes() {
        return this.estudianteService.findAll();
    }
}