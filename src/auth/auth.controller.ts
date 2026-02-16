import { Body, Controller, HttpCode, HttpStatus, Post, Res } from '@nestjs/common';
import { AuthService } from './auth.service';
import { loginDto } from './auth.dto';
import type { Response } from 'express';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @HttpCode(HttpStatus.OK)
  @Post('/login')
  async loginUser(@Body() loginDto: loginDto, @Res({passthrough : true}) res : Response) {
    const user = await this.authService.loginUser(loginDto);
    res.cookie("access_token", user.token, {httpOnly : true, sameSite : "strict", maxAge: 1000 * 60 * 60})
    return {
      statusCode: HttpStatus.OK,
      data: user,
    };
  }

  @HttpCode(HttpStatus.NO_CONTENT)
  @Post("/logout")
  logout(@Res({passthrough : true}) res : Response){
    res.clearCookie("access_token").clearCookie("refresh_token")
    return
  }
}
