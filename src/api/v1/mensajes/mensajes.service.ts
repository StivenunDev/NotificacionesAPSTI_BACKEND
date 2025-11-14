
import { Injectable } from '@nestjs/common';
import { AdjuntoMensajeService } from 'src/adjunto_mensaje/adjunto_mensaje.service';
import { MensajeService } from 'src/mensaje/mensaje.service';
import { PlantillaMensajeService } from 'src/plantilla_mensaje/plantilla_mensaje.service';

@Injectable()
export class MensajesService {
    constructor(
        private readonly mensajeService: MensajeService,
        private readonly plantillaMensaje: PlantillaMensajeService,
        private readonly adjuntoMensajeService: AdjuntoMensajeService,

    ){}
}