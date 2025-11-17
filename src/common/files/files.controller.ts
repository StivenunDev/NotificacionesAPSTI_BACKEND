import {
    Controller,
    Post,
    UseInterceptors,
    UploadedFile,
    BadRequestException,
    Req,
} from '@nestjs/common';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname, join } from 'path';
import * as fs from 'fs'; // Importamos 'fs' para manejar el sistema de archivos
import type { Request } from 'express';

@Controller('api/v1/files')
export class FilesController {
    
    @Post('upload')
    @UseInterceptors(
        FileInterceptor('file', {
        storage: diskStorage({
            destination: (req, file, cb) => {
            // 1. Definir la carpeta destino base
            const baseFolder = './uploads';
            
            // 2. Organizar por TIPO de archivo
            let subFolder = 'others'; // Carpeta por defecto

            if (file.mimetype.match(/\/(jpg|jpeg|png|gif)$/)) {
                subFolder = 'images'; // Si es imagen, va a /uploads/images
            } else if (file.mimetype.match(/\/(pdf|doc|docx|xls|xlsx)$/)) {
                subFolder = 'documents'; // Si es doc, va a /uploads/documents
            }

            const uploadPath = join(baseFolder, subFolder);

            // 3. CREAR LA CARPETA AUTOMÁTICAMENTE SI NO EXISTE
            if (!fs.existsSync(uploadPath)) {
                fs.mkdirSync(uploadPath, { recursive: true });
            }

            cb(null, uploadPath);
            },
            filename: (req, file, cb) => {
            const randomName = Array(32)
                .fill(null)
                .map(() => Math.round(Math.random() * 16).toString(16))
                .join('');
            cb(null, `${randomName}${extname(file.originalname)}`);
            },
        }),
        // (Opcional: Filtros de archivo y límites aquí)
        limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
        }),
    )
    uploadFile(@UploadedFile() file: Express.Multer.File, @Req() req: Request) {
        if (!file) {
        throw new BadRequestException('No se ha subido ningún archivo');
        }

        const protocol = req.protocol;
        const host = req.get('host');
        
        // OJO: La URL debe incluir la subcarpeta que decidimos arriba
        // Para saber dónde quedó, podemos analizar el path o el mimetype
        let subFolder = 'others';
        if (file.mimetype.match(/\/(jpg|jpeg|png|gif)$/)) {
        subFolder = 'images';
        } else if (file.mimetype.match(/\/(pdf|doc|docx|xls|xlsx)$/)) {
        subFolder = 'documents';
        }

        // Generamos la URL correcta: http://localhost:3000/uploads/images/archivo.jpg
        const secureUrl = `${protocol}://${host}/uploads/${subFolder}/${file.filename}`;

        return {
        message: 'Archivo subido y organizado exitosamente',
        url: secureUrl,
        };
    }
}