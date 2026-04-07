import { Module } from '@nestjs/common';
import { DatabaseModule } from './database/database.module';
import { ParametersModule } from './parameters/parameters.module';
import { ClassesModule } from './classes/classes.module';
import { AppController } from './app.controller';
import { AppService } from './app.service';

@Module({
  imports: [
    DatabaseModule,
    ParametersModule,
    ClassesModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}