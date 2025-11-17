import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    ParseIntPipe, // o ParseUUIDPipe
    ValidationPipe,
    HttpCode,
    HttpStatus,
} from '@nestjs/common';

import { CreateMensajeDto } from 'src/mensaje/dto/create-mensaje.dto';
import { UpdateMensajeDto } from 'src/mensaje/dto/update-mensaje.dto';
import { MensajeService } from 'src/mensaje/mensaje.service';


@Controller('api/v1/notificaciones/mensaje')
export class MensajeController {
    constructor(private readonly mensajeService: MensajeService) {}

    @Post()
    @HttpCode(HttpStatus.CREATED)
    async create(@Body(new ValidationPipe()) createMensajeDto: CreateMensajeDto) {
        return await this.mensajeService.create(createMensajeDto);
    }

    @Get()
    async findAll() {   
        return await this.mensajeService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {
        return await this.mensajeService.findOne(id);
    }

    @Patch(':id')
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body(new ValidationPipe()) updateMensajeDto: UpdateMensajeDto,
    ) {
        return await this.mensajeService.update(id, updateMensajeDto);
    }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    async remove(@Param('id', ParseIntPipe) id: number) {
        return await this.mensajeService.remove(id);
    }

}