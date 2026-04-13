import { Controller, Get } from '@nestjs/common';

@Controller()
export class AppController {

  @Get()
  getHello(): string {
    return 'Hello World!';
  }

  @Get('user')
  getUser(): object {
    const userInput = 'role';
    const obj: any = {};

    // Layer 1 test: object injection - ESLint will catch this
    obj[userInput] = 'admin';
    return obj;
  }
}