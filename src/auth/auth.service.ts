import { Injectable, UnauthorizedException } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { loginDto } from './auth.dto';
import { JwtService } from 'src/user/jwt.service';
import { HashService } from 'src/user/hash.service';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService : JwtService,
    private hashService : HashService
  ) {}

  async loginUser(loginDto: loginDto) {
    const user = await this.userService.findUserByEmail(loginDto.email, true);
    if (!user) {
      throw new UnauthorizedException('invalid credentials');
    }

    const passwordCheck = await this.hashService.verify(
      loginDto.password,
      user.password,
    );
    if (!passwordCheck) {
      throw new UnauthorizedException('invalid credentials');
    }

    const token = this.jwtService.signAccessToken({ id: user._id, role : user.role })

    return {
      id: user._id,
      username: user.username,
      email: user.email,
      token: token,
    };
  }
  
}
