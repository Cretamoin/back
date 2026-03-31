import { Controller, Post, Body } from '@nestjs/common';
import { AuthService } from './auth.service';
import { check } from './dto/create-auth.dto';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('login')
  checking(@Body() body: check){
    const user = body.identifiant;
    const pwd = body.pwd;
    return 'user : ' + user + '\nPassword : ' + pwd;
  }
}