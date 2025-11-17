import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { AdminModule } from 'src/admin/admin.module';       // Importar
import { EstudianteModule } from 'src/estudiante/estudiante.module'; // Importar
import { PassportModule } from '@nestjs/passport';
import { JwtModule } from '@nestjs/jwt';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtStrategy } from './jwt.strategy';

@Module({
  imports: [
    AdminModule,      // Para poder validar admins
    EstudianteModule, // Para poder validar estudiantes
    PassportModule,
JwtModule.registerAsync({
      imports: [ConfigModule],
      inject: [ConfigService],

      useFactory: async (configService: ConfigService) => ({
        // CORRECCIÓN: Cambiar .get() por .getOrThrow()
        secret: configService.getOrThrow<string>('JWT_SECRET'),
        signOptions: { 
            // Aquí sí usamos .get() con un valor por defecto '24h' por seguridad
            expiresIn: (configService.get<string>('JWT_EXPIRATION') || '24h') as any,
        },
      }),
    }),
  ],
  controllers: [AuthController],
  providers: [AuthService, JwtStrategy],
  exports: [AuthService], // Exportar por si acaso
})
export class AuthModule {}