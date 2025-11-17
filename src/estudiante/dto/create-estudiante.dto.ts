import { IsString, IsEmail, IsOptional, IsBoolean, IsNotEmpty, MaxLength,MinLength } from 'class-validator';

export class CreateEstudianteDto {

    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    nombres: string;


    @IsString()
    @IsNotEmpty()
    @MaxLength(100)
    apellidos: string;


    @IsEmail()
    @IsOptional()
    @MaxLength(150)
    correo?: string;
    
    @IsString()
    @IsNotEmpty()
    @MinLength(8, { message: 'La contraseña debe tener al menos 8 caracteres' })
    password: string;


    @IsOptional()
    @IsBoolean()
    activo?: boolean = true;


    @IsOptional()
    @IsBoolean()
    pushConsent?: boolean = true;
}