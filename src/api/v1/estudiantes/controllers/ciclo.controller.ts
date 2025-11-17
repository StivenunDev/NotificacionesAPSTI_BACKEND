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
import { CicloService } from 'src/ciclo/ciclo.service';
import { CreateCicloDto } from 'src/ciclo/dto/create-ciclo.dto';
import { UpdateCicloDto } from 'src/ciclo/dto/update-ciclo.dto';


@Controller('api/v1/estudiantes/ciclos')
export class CicloController {
    constructor(private readonly cicloService: CicloService) {}

    @Post()
    @HttpCode(HttpStatus.CREATED)
    async create(
        @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
        createCicloDto: CreateCicloDto,
    ) {
        return await this.cicloService.create(createCicloDto);
    }

    @Get()
    async findAll() {
        return await this.cicloService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {
        return await this.cicloService.findOne(id);
    }

    @Patch(':id')
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body(new ValidationPipe({ whitelist: true, forbidNonWhitelisted: true }))
        updateCicloDto: UpdateCicloDto,
    ) {
        return await this.cicloService.update(id, updateCicloDto);
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    async remove(@Param('id', ParseIntPipe) id: number) {
        await this.cicloService.remove(id);
        // ✅ Sin return: 204 No Content no debe tener cuerpo
    }
}