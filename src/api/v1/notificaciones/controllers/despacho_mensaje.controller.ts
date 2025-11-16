import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    ParseIntPipe,
    ValidationPipe,
    HttpCode,
    HttpStatus,
} from '@nestjs/common';
import { DespachoMensajeService } from 'src/despacho_mensaje/despacho_mensaje.service';
import { CreateDespachoMensajeDto } from 'src/despacho_mensaje/dto/create-despacho_mensaje.dto';
import { UpdateDespachoMensajeDto } from 'src/despacho_mensaje/dto/update-despacho_mensaje.dto';


@Controller('notificaciones/despachos')
export class DespachoMensajeController {
    constructor(
        private readonly despachoMensajeService: DespachoMensajeService,
    ) {}

    // esto solo se hara en el controlador de notificaciones
    // @Post()
    // async create(@Body(new ValidationPipe()) createDespachoMensajeDto: CreateDespachoMensajeDto) {
    //     return await this.despachoMensajeService.create(createDespachoMensajeDto);
    // }

    @Get()
    async findAll() {
        return await this.despachoMensajeService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {
        return await this.despachoMensajeService.findOne(id);
    }

    @Patch(':id')
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body(new ValidationPipe()) updateDespachoMensajeDto: UpdateDespachoMensajeDto,
    ) {
        return await this.despachoMensajeService.update(id, updateDespachoMensajeDto);
    }
    // no se debe eliminar, siempre se necesita saber que paso
    // @Delete(':id')
    // @HttpCode(HttpStatus.NO_CONTENT)
    // async remove(@Param('id', ParseIntPipe) id: number) {
    //     return await this.despachoMensajeService.remove(id);
    // }
}