import {
    Controller,
    Get,
    Post,
    Body,
    Patch,
    Param,
    Delete,
    ParseIntPipe,
    HttpCode,
    HttpStatus,
    Logger,
    NotImplementedException,
} from '@nestjs/common';
import { AdjuntoMensajeService } from 'src/adjunto_mensaje/adjunto_mensaje.service';
import { CreateAdjuntoMensajeDto } from 'src/adjunto_mensaje/dto/create-adjunto_mensaje.dto';
import { UpdateAdjuntoMensajeDto } from 'src/adjunto_mensaje/dto/update-adjunto_mensaje.dto';



@Controller('api/v1/notificaciones/adjuntos')
export class AdjuntoMensajeController {
    constructor(
        private readonly adjuntoMensajeService: AdjuntoMensajeService,
    ) {}

//     /**
//    * TODO: Este endpoint debe ser refactorizado para
//    * aceptar 'multipart/form-data' (subida de archivos)
//    * usando @UseInterceptors(FileInterceptor('file')).
//    *
//    * El servicio 'AdjuntoMensajeService.create' debe ser llamado
//    * por un 'FileUploadService' que primero suba el archivo a S3/GCS.
//    */
//     @Post()
//     create() {
//         throw new NotImplementedException(
//         'La creación de adjuntos debe ser implementada con subida de archivos (multipart/form-data)',
//         );
//     }

//     @Post()
//     async create(@Body() createAdjuntoMensajeDto: CreateAdjuntoMensajeDto) {
//         return await this.adjuntoMensajeService.create(createAdjuntoMensajeDto);
//     }

    @Get()
    async findAll() {
        return await this.adjuntoMensajeService.findAll();
    }

    @Get(':id')
    async findOne(@Param('id', ParseIntPipe) id: number) {
        return await this.adjuntoMensajeService.findOne(id);
    }

    // @Patch(':id')
    // async update(
    //     @Param('id', ParseIntPipe) id: number,
    //     @Body() updateAdjuntoMensajeDto: UpdateAdjuntoMensajeDto,
    // ) {
    //     return await this.adjuntoMensajeService.update(id, updateAdjuntoMensajeDto);
    // }

    @Delete(':id')
    @HttpCode(HttpStatus.NO_CONTENT)
    async remove(@Param('id', ParseIntPipe) id: number) {
        return await this.adjuntoMensajeService.remove(id);
    }
}