import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { NotFoundException } from '@nestjs/common';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  // 👇 Endpoint temporales para probar el filtro global HttpExceptionFilter
  @Get('test/not-found')
  testNotFound() {
    throw new NotFoundException('Recurso no encontrado');
  }
}
