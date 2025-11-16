import { Injectable, NotFoundException } from '@nestjs/common';

// --- DTOs de Capa 1 ---
import { CreateEstudianteDto } from 'src/estudiante/dto/create-estudiante.dto';
import { UpdateEstudianteDto } from 'src/estudiante/dto/update-estudiante.dto';
import { CreateMatriculaDto } from 'src/matricula/dto/create-matricula.dto';
import { CreateDispositivoDto } from 'src/dispositivo/dto/create-dispositivo.dto';

// --- Servicios de Capa 1 (Base) ---
import { EstudianteService } from 'src/estudiante/estudiante.service';
import { MatriculaService } from 'src/matricula/matricula.service';
import { CarreraService } from 'src/carrera/carrera.service';
import { CicloService } from 'src/ciclo/ciclo.service';
import { DispositivoService } from 'src/dispositivo/dispositivo.service';

@Injectable()
export class EstudiantesService {
    constructor(
        // Inyectamos todos los servicios base (Capa 1) que esta funcionalidad necesita
        private readonly estudianteBaseService: EstudianteService,
        private readonly matriculaBaseService: MatriculaService,
        private readonly carreraBaseService: CarreraService,
        private readonly cicloBaseService: CicloService,
        private readonly dispositivoBaseService: DispositivoService,
    ) {}

    // --- Métodos CRUD Simples (Pasan la solicitud a la Capa 1) ---

    create(createEstudianteDto: CreateEstudianteDto) {
        // La lógica de 'ConflictException' por correo duplicado
        // ya está en el servicio base.
        return this.estudianteBaseService.create(createEstudianteDto);
    }

    findAll() {
        return this.estudianteBaseService.findAll();
    }

    findOne(id: number) {
        // El 'NotFoundException' ya está en el servicio base.
        return this.estudianteBaseService.findOne(id);
    }

    update(id: number, updateEstudianteDto: UpdateEstudianteDto) {
        return this.estudianteBaseService.update(id, updateEstudianteDto);
    }

    remove(id: number) {
        return this.estudianteBaseService.remove(id);
    }

    // --- Métodos de Orquestación (Lógica de Negocio Real) ---

    /**
     * Inscribe a un estudiante en una carrera y ciclo.
     * Esta es la lógica de "funcionalidad" de la que hablabas.
     */
    async createMatricula(
        estudianteId: number,
        createMatriculaDto: CreateMatriculaDto,
    ) {
    // 1. Validar que el estudiante existe
    // (findOne lanzará NotFoundException si no existe)
    await this.estudianteBaseService.findOne(estudianteId);

    // 2. Validar que la carrera existe
    await this.carreraBaseService.findOne(createMatriculaDto.carreraId);

    // 3. Validar que el ciclo existe
    await this.cicloBaseService.findOne(createMatriculaDto.cicloId);

    // 4. Crear la matrícula usando el servicio base
    // Aseguramos que el ID del estudiante sea el del parámetro de la URL
    return this.matriculaBaseService.create({
        ...createMatriculaDto,
        estudianteId: estudianteId,
        });
    }

    /**
     * Registra un dispositivo para un estudiante específico.
     * Este método DEBE ser llamado desde un endpoint autenticado.
     */
    async registerDevice(
        estudianteId: number, // Este ID vendrá de la Autenticación
        createDispositivoDto: CreateDispositivoDto,
    ) {
        // 1. Validar que el estudiante existe
        await this.estudianteBaseService.findOne(estudianteId);

        // 2. Llamar al servicio base de dispositivos
        // El servicio base (Capa 1) ya tiene la lógica de "Upsert"
        return this.dispositivoBaseService.registerDevice(
        createDispositivoDto,
        estudianteId,
        );
    }
}