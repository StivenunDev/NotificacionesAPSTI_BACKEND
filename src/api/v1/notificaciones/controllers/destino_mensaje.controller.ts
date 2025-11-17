import {
    Controller,
    Get,
    Param,
    ParseIntPipe,
} from '@nestjs/common';
import { DestinoMensajeService } from 'src/destino_mensaje/destino_mensaje.service';
import { CreateDestinoMensajeDto } from 'src/destino_mensaje/dto/create-destino_mensaje.dto';
import { UpdateDestinoMensajeDto } from 'src/destino_mensaje/dto/update-destino_mensaje.dto';


@Controller('api/v1/notificaciones/destinos')
export class DestinoMensajeController {
    constructor(
        private readonly destinoMensajeService: DestinoMensajeService,
    ) {}

    // @Post()
    // async create(@Body() createDestinoMensajeDto: CreateDestinoMensajeDto) {
    //     return await this.destinoMensajeService.create(createDestinoMensajeDto);
    // }

    @Get()
    async findAll() {
        return await this.destinoMensajeService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {
        return await this.destinoMensajeService.findOne(id);
    }

    // @Patch(':id')
    // async update(
    //     @Param('id', ParseIntPipe) id: number,
    //     @Body() updateDestinoMensajeDto: UpdateDestinoMensajeDto,
    // ) {
    //     return await this.destinoMensajeService.update(id, updateDestinoMensajeDto);
    // }

    // @Delete(':id')
    // async remove(@Param('id', ParseIntPipe) id: number) {
    //     return await this.destinoMensajeService.remove(id);
    // }
}