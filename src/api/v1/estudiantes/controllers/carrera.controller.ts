import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    ValidationPipe,
    ParseIntPipe,
    HttpCode,
    HttpStatus,
} from '@nestjs/common';
import { CarreraService } from 'src/carrera/carrera.service';
import { CreateCarreraDto } from 'src/carrera/dto/create-carrera.dto';
import { UpdateCarreraDto } from 'src/carrera/dto/update-carrera.dto';


@Controller('api/v1/estudiantes/carrera')
export class CarreraController {
    constructor(private readonly carreraService: CarreraService) {}

    @Post()
    @HttpCode(HttpStatus.CREATED)
    async create(
        @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
        createCarreraDto: CreateCarreraDto,
    ) {
        return await this.carreraService.create(createCarreraDto);
    }

    @Get()
    async findAll() {
        return await this.carreraService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {
        return await this.carreraService.findOne(id);
    }

    @Patch(':id')
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
        updateCarreraDto: UpdateCarreraDto,
    ) {
        return await this.carreraService.update(id, updateCarreraDto);
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    async remove(@Param('id', ParseIntPipe) id: number) {
        await this.carreraService.remove(id);
        // ✅ Sin `return`: 204 no debe tener cuerpo
    }
}