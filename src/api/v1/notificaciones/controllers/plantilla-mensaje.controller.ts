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
import { CreatePlantillaMensajeDto } from 'src/plantilla_mensaje/dto/create-plantilla_mensaje.dto';
import { UpdatePlantillaMensajeDto } from 'src/plantilla_mensaje/dto/update-plantilla_mensaje.dto';
import { PlantillaMensajeService } from 'src/plantilla_mensaje/plantilla_mensaje.service';


@Controller('api/v1/notificaciones/plantillas')
export class PlantillaMensajeController {
    constructor(
        private readonly plantillaMensajeService: PlantillaMensajeService,
    ) {}

    @Post()
    @HttpCode(HttpStatus.CREATED)
    async create(@Body() createPlantillaMensajeDto: CreatePlantillaMensajeDto) {
        return await this.plantillaMensajeService.create(createPlantillaMensajeDto);
    }

    @Get()
    async findAll() {
        return await this.plantillaMensajeService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {
        return await this.plantillaMensajeService.findOne(id);
    }

    @Patch(':id')
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body(new ValidationPipe()) updatePlantillaMensajeDto: UpdatePlantillaMensajeDto,
    ) {
        return await this.plantillaMensajeService.update(id, updatePlantillaMensajeDto);
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    async remove(@Param('id', ParseIntPipe) id: number) {
        return await this.plantillaMensajeService.remove(id);
    }
}