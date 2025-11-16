import {
    IsString,
    IsOptional,
    IsNumber,
    IsArray,
    IsBoolean,
    IsDateString,
    ArrayNotEmpty,
    IsNotEmpty,
    ValidateIf,
    IsEnum,
    MaxLength,
} from 'class-validator';

// Es buena práctica definir los canales permitidos
export enum CanalEnum {
    PUSH = 'push',
    IN_APP = 'in-app',
    EMAIL = 'email',
}

export class CreateNotificationDto {
    // --- 1. Sección de 'Mensaje' (El Contenido) ---

    @IsString()
    @IsNotEmpty()
    @MaxLength(255)
    titulo: string;

    @IsString()
    @IsNotEmpty()
    cuerpo: string;

    @IsOptional()
    @IsNumber()
    plantillaId?: number;

    @IsOptional()
    @IsArray()
    @IsNumber({}, { each: true })
    adjuntoIds?: number[];

    // --- 2. Sección de 'Despacho' (La Logística) ---

    @IsArray()
    @ArrayNotEmpty()
    @IsEnum(CanalEnum, { each: true })
    canales: string[]; // Tu entidad usa 'string[]', así que esto es correcto

    @IsOptional()
    @IsDateString()
    programadoPara?: Date; // Si es nulo, se envía AHORA

    @IsOptional()
    @IsString()
    creadoPor?: string; // En un futuro, esto vendría del usuario autenticado

    // --- 3. Sección de 'Destino' (La Segmentación) ---

    @IsBoolean()
    enviarATodos: boolean;

    @ValidateIf((o) => o.enviarATodos === false) // Solo validar si NO es para todos
    @IsOptional()
    @IsArray()
    @IsNumber({}, { each: true })
    carreraIds?: number[];

    @ValidateIf((o) => o.enviarATodos === false)
    @IsOptional()
    @IsArray()
    @IsNumber({}, { each: true })
    cicloIds?: number[];
}