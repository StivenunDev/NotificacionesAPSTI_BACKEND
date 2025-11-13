import { DespachoMensaje } from 'src/despacho_mensaje/entities/despacho_mensaje.entity';
import { Dispositivo } from 'src/dispositivo/entities/dispositivo.entity';
import { Estudiante } from 'src/estudiante/entities/estudiante.entity';
import { Mensaje } from 'src/mensaje/entities/mensaje.entity';
import {
    Entity,
    PrimaryGeneratedColumn,
    Column,
    ManyToOne,
    JoinColumn,
    Index,
} from 'typeorm';


@Entity('log_entregas')
export class LogEntrega {
    @PrimaryGeneratedColumn({ name: 'id_log_entregas', type: 'bigint' })
    id: string; // Se usa string para bigint para evitar problemas de precisión

    @Index() // Para buscar todos los logs de un despacho
    @Column({ name: 'despacho_id' })
    despachoId: number;

    @Index() // Para buscar todos los logs de un mensaje
    @Column({ name: 'mensaje_id' })
    mensajeId: number;

    @Index() // Para buscar todos los logs de un estudiante
    @Column({ name: 'estudiante_id', nullable: true })
    estudianteId: number;

    @Index() // Para buscar todos los logs de un dispositivo
    @Column({ name: 'dispositivo_id', nullable: true })
    dispositivoId: number;

    @Column({ length: 50 })
    canal: string; // 'push', 'email', 'sms', 'in-app'

    @Column({ name: 'fecha_intento', type: 'datetime', nullable: true })
    fechaIntento: Date;

    @Index() // Para buscar rápido todos los envíos fallidos
    @Column({
        type: 'enum',
        enum: ['pendiente', 'exitoso', 'fallido'],
        default: 'pendiente',
    })
    estado: string;

    @Column({ name: 'detalle_error', type: 'text', nullable: true })
    detalleError: string;

    @Column({ name: 'proveedor_response', type: 'json', nullable: true })
    proveedorResponse: object; // Respuesta JSON de FCM, SendGrid, etc.

    @Column({ type: 'int', default: 1 })
    intento: number;

    @Column({ name: 'enviado_a_todos', type: 'boolean', default: false })
    enviadoATodos: boolean;

    // --- Relaciones ---

    @ManyToOne(() => DespachoMensaje, (despacho) => despacho.logsEntrega, {
        onDelete: 'CASCADE', // Si se borra el Despacho, se borran sus logs.
    })
    @JoinColumn({ name: 'despacho_id' })
    despacho: DespachoMensaje;

    @ManyToOne(() => Mensaje, (mensaje) => mensaje.logsEntrega, {
        onDelete: 'CASCADE', // Si se borra el Mensaje, se borran sus logs.
    })
    @JoinColumn({ name: 'mensaje_id' })
    mensaje: Mensaje;

    @ManyToOne(() => Estudiante, (estudiante) => estudiante.logsEntrega, {
        nullable: true,
        onDelete: 'SET NULL', // ¡Importante!
    })
    @JoinColumn({ name: 'estudiante_id' })
    estudiante: Estudiante;

    @ManyToOne(() => Dispositivo, (dispositivo) => dispositivo.logsEntrega, {
        nullable: true,
        onDelete: 'SET NULL', // ¡Importante!
    })
    @JoinColumn({ name: 'dispositivo_id' })
    dispositivo: Dispositivo;
}