import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from './roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector : Reflector){}
  canActivate(context: ExecutionContext): boolean {
    const roles  = this.reflector.getAllAndOverride(ROLES_KEY, [context.getClass(), context.getHandler()])
    const req = context.switchToHttp().getRequest()
    return true;
  }
}
