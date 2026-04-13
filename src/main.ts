import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  // Layer 1 test: eval with expression - ESLint will catch this
  const userInput = "console.log('test')";
  eval(userInput);

  const app = await NestFactory.create(AppModule);
  await app.listen(3000);
}
bootstrap();