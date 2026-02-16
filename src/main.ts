import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ValidationPipe } from '@nestjs/common';
import cookieParser from "cookie-parser"
import { GlobalErrorHandlerFilter } from './common/filter/global-error-handler/global-error-handler.filter';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalFilters(new GlobalErrorHandlerFilter())
  app.useGlobalPipes(new ValidationPipe({
    whitelist : true,
    forbidNonWhitelisted : true,
    transform : true
  }))
  app.use(cookieParser())
  await app.listen(process.env.PORT ?? 3000);
}
bootstrap();
