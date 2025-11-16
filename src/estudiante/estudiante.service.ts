import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';
import { CreateEstudianteDto } from './dto/create-estudiante.dto';
import { UpdateEstudianteDto } from './dto/update-estudiante.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Estudiante } from './entities/estudiante.entity';
import { Repository } from 'typeorm';

@Injectable()
export class EstudianteService {
  constructor(
    @InjectRepository(Estudiante)
    private readonly estudianteRepository: Repository<Estudiante>,
  ) {}

  async create(createEstudianteDto: CreateEstudianteDto): Promise<Estudiante> {
    const estudiante = this.estudianteRepository.create(createEstudianteDto);
    try {
      return await this.estudianteRepository.save(estudiante);
    } catch (error) {
      // Manejar error de llave única (ej: correo duplicado)
      if (error.code === 'ER_DUP_ENTRY') {
        throw new ConflictException('El correo electrónico ya existe');
      }
      throw error;
    }
  }

  findAll(): Promise<Estudiante[]> {
    // Por defecto, no cargamos relaciones pesadas al listar todo
    return this.estudianteRepository.find();
  }

  async findOne(id: number): Promise<Estudiante> {
    const estudiante = await this.estudianteRepository.findOne({
      where: { id },
      // Al buscar uno, sí cargamos sus relaciones
      relations: ['matriculas', 'dispositivos'],
    });

    if (!estudiante) {
      throw new NotFoundException(`Estudiante con ID ${id} no encontrado`);
    }
    return estudiante;
  }

  async update(
    id: number,
    updateEstudianteDto: UpdateEstudianteDto,
  ): Promise<Estudiante> {
    const estudiante = await this.estudianteRepository.preload({
      id,
      ...updateEstudianteDto,
    });

    if (!estudiante) {
      throw new NotFoundException(`Estudiante con ID ${id} no encontrado`);
    }

    try {
      return await this.estudianteRepository.save(estudiante);
    } catch (error) {
      if (error.code === 'ER_DUP_ENTRY') {
        throw new ConflictException('El correo electrónico ya existe');
      }
      throw error;
    }
  }

  async remove(id: number) {
    const estudiante = await this.findOne(id);
    await this.estudianteRepository.remove(estudiante);
    return { message: `Estudiante con ID ${id} eliminado` };
  }
}