import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UserModule } from './user/user.module';
import { APP_PIPE } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { APP_FILTER } from '@nestjs/core';
import { HttpExceptionFilter } from './common/filters/http-exception.filter';

@Module({
  imports: [UserModule],
  controllers: [AppController],
  providers: [
    AppService,
    {
      provide: APP_PIPE,
      useFactory: () =>
        new ValidationPipe({
          // whitelist: true -> Elimina cualquier propiedad que no esté decorada en el DTO
          whitelist: true,
          // En lugar de eliminarlas, lanza un error 400 si llegan propiedades no declaradas en el DTO
          forbidNonWhitelisted: true,
          // Le dice al pipe que transforme automáticamente los valores al tipo declarado en el DTO o en los parámetros del controller, en lugar de dejarlos como strings crudos.
          transform: true,
        }),
    },
    {
      provide: APP_FILTER,
      useClass: HttpExceptionFilter,
    },
  ],
})
export class AppModule {}
