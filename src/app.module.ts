import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { EstudianteModule } from './estudiante/estudiante.module';
import { CarreraModule } from './carrera/carrera.module';
import { CicloModule } from './ciclo/ciclo.module';
import { MatriculaModule } from './matricula/matricula.module';
import { DispositivoModule } from './dispositivo/dispositivo.module';
import { PlantillaMensajeModule } from './plantilla_mensaje/plantilla_mensaje.module';
import { MensajeModule } from './mensaje/mensaje.module';
import { AdjuntoMensajeModule } from './adjunto_mensaje/adjunto_mensaje.module';
import { DespachoMensajeModule } from './despacho_mensaje/despacho_mensaje.module';
import { LogEntregaModule } from './log_entrega/log_entrega.module';
import { DestinoMensajeModule } from './destino_mensaje/destino_mensaje.module';

@Module({
  imports: [TypeOrmModule.forRoot({
    type:'mysql',
    host:'localhost',
    port:3306,
    username: 'root',
    password: '',
    database: 'notificacionapsti_bd_v2',
    entities: [__dirname+ '/**/*.entity{.ts,.js}'],
    synchronize: false,
    logging: true
  }), 
  EstudianteModule,
  CarreraModule, 
  CicloModule, 
  MatriculaModule, 
  DispositivoModule, 
  PlantillaMensajeModule, 
  MensajeModule, 
  AdjuntoMensajeModule, 
  DestinoMensajeModule, 
  DespachoMensajeModule, 
  LogEntregaModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
