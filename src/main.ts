import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  app.enableCors();

  const config = new DocumentBuilder()
    .setTitle('API freelance')
    .setDescription('test')
    .setVersion('version du projet')
    .addBearerAuth()
    .build();
  const runner = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('docs', app, runner);

  await app.listen(process.env.PORT ?? 3020);
}
bootstrap();
