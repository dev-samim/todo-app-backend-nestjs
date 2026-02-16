import { Injectable } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import jwt from 'jsonwebtoken';

@Injectable()
export class JwtService {
  constructor(private configService: ConfigService) {}
  signAccessToken(payload) {
    const JWT_SECRET = String(this.configService.get('JWT_SECRET'));
    const JWT_EXPIRES_IN = this.configService.get('JWT_EXPIRES_IN');
    const token = jwt.sign(payload, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN,
    });
    return token
  }
  validateAccessToken(token : string){
    const JWT_SECRET = String(this.configService.get<string>('JWT_SECRET'));
    const payload = jwt.verify(token, JWT_SECRET)
    return payload
  }
}
