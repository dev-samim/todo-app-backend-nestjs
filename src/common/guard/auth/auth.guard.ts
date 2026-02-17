import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { JwtService } from 'src/user/jwt.service';

@Injectable()
export class AuthGuard implements CanActivate {
  constructor(private jwtService : JwtService) {}

  canActivate(context: ExecutionContext): boolean {
    const ctx = context.switchToHttp();
    const req = ctx.getRequest();
    const token = req.cookies['access_token']
    if (!token) {
      throw new UnauthorizedException("invalid access token");
    }
    try {
      const payload = this.jwtService.validateAccessToken(token) as {id : string, role : string}
      req.user = payload;
    } catch (error) {
      throw new UnauthorizedException("invalid access token");
    }
    return true;
  }
}
