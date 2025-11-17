import {
    IsString,
    IsOptional,
    IsNumber,
    IsArray,
    IsBoolean,
    IsEnum,
    IsNotEmpty,
    MaxLength,
    IsObject,
} from 'class-validator';

export enum EstadoMensaje {
    BORRADOR = 'borrador',
    PUBLICADO = 'publicado',
    ARCHIVADO = 'archivado',
}

export class CreateMensajeDto {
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
    @IsObject() // O IsArray() si 'canalesPreferidos' es un array de strings
    canalesPreferidos?: object;

    @IsOptional()
    @IsBoolean()
    publico?: boolean = false;

    // a partir del usuario logueado, por eso no suele ser obligatorio aquí.
    @IsOptional()
    @IsNumber()
    adminId?: number;

    @IsOptional()
    @IsEnum(EstadoMensaje)
    estado?: EstadoMensaje = EstadoMensaje.BORRADOR;
}