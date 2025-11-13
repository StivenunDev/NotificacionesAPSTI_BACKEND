import { IsString, IsEmail, IsOptional, IsBoolean, IsNotEmpty, MaxLength } from 'class-validator';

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


    @IsOptional()
    @IsBoolean()
    activo?: boolean = true;


    @IsOptional()
    @IsBoolean()
    pushConsent?: boolean = true;
}