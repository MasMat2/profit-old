import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { DatabaseModule } from './database/database.module';
import { ParametersModule } from './parameters/parameters.module';
import { ClassesModule } from './classes/classes.module';
import { SociosModule } from './socios/socios.module';
import { MensualidadesModule } from './mensualidades/mensualidades.module';
import { DescuentosModule } from './descuentos/descuentos.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    DatabaseModule,
    ParametersModule,
    ClassesModule,
    SociosModule,
    MensualidadesModule,
    DescuentosModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}