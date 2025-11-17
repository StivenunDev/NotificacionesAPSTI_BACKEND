import {
    IsString,
    IsEmail,
    IsNotEmpty,
    MinLength,
    IsEnum,
    IsOptional,
    IsBoolean,
    MaxLength,
} from 'class-validator';

// Definimos los roles posibles (deben coincidir con tu BD y Entidad)
export enum AdminRol {
    ADMIN = 'admin',
    OPERARIO = 'operario',
}

export class CreateAdminDto {
    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    nombres: string;

    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    apellidos: string;

    @IsEmail()
    @IsNotEmpty()
    @MaxLength(150)
    correo: string;

    @IsString()
    @IsNotEmpty()
    @MinLength(8, { message: 'La contraseña debe tener al menos 8 caracteres' })
    password: string;

    @IsEnum(AdminRol)
    @IsOptional()
    rol?: AdminRol; // Si no se envía, la BD pondrá 'operario' por defecto

    @IsBoolean()
    @IsOptional()
    activo?: boolean;
}