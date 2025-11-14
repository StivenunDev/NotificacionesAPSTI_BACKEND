// src/api/v1/api-v1.service.ts
import { Injectable } from '@nestjs/common';
import { DespachoMensajeService } from 'src/despacho_mensaje/despacho_mensaje.service';
import { DestinoMensajeService } from 'src/destino_mensaje/destino_mensaje.service';
import { DispositivoService } from 'src/dispositivo/dispositivo.service';
import { LogEntregaService } from 'src/log_entrega/log_entrega.service';

@Injectable()
export class DespachoService {
    constructor(
        private readonly despachoMensajeService: DespachoMensajeService,
        private readonly destinoMensajeService: DestinoMensajeService,
        private readonly dispositivoService : DispositivoService,
        private readonly logEntregaService: LogEntregaService,
    ){}
}