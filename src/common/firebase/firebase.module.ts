import { Module, Global } from '@nestjs/common';
import { FirebaseService } from './firebase.service';

@Global() // ¡Importante! Global para no tener que importarlo en cada módulo
@Module({
    providers: [FirebaseService],
    exports: [FirebaseService],
})
export class FirebaseModule {}