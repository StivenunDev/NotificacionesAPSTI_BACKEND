import { Dispositivo } from 'src/dispositivo/entities/dispositivo.entity';
import { LogEntrega } from 'src/log_entrega/entities/log_entrega.entity';
import { Matricula } from 'src/matricula/entities/matricula.entity';
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    CreateDateColumn,
    OneToMany,
    Index,
} from 'typeorm';

@Entity('estudiantes')
export class Estudiante {
    @PrimaryGeneratedColumn({ name: 'id_estudiantes' })
    id: number;

    @Column({ length: 100 })
    nombres: string;

    @Column({ length: 100 })
    apellidos: string;

    @Index({ unique: true })
    @Column({ length: 150, unique: true, nullable: true })
    correo: string;

    @Column({ type: 'boolean', default: true })
    activo: boolean;

    @Column({ name: 'push_consent', type: 'boolean', default: true })
    pushConsent: boolean;

    @CreateDateColumn({ name: 'creado_en', type: 'datetime' })
    creadoEn: Date;

    // --- Relaciones ---

    @OneToMany(() => Dispositivo, (dispositivo) => dispositivo.estudiante)
    dispositivos: Dispositivo[];

    @OneToMany(() => Matricula, (matricula) => matricula.estudiante)
    matriculas: Matricula[];

    @OneToMany(() => LogEntrega, (log) => log.estudiante)
    logsEntrega: LogEntrega[];
}