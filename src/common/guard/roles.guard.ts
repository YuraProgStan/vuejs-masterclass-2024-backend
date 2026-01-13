import {
  Injectable,
  CanActivate,
  ExecutionContext,
  ForbiddenException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorator/roles.decorator';
import { IJwtPayload } from '@module/auth/types/jwt-payload.type';
import { Request } from 'express';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(ctx: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(
      ROLES_KEY,
      [ctx.getHandler(), ctx.getClass()],
    );

    if (!requiredRoles) return true;

    const request = ctx
      .switchToHttp()
      .getRequest<Request & { user: IJwtPayload }>();
    const user = request.user;

    if (!requiredRoles.some((role) => user.roles.includes(role))) {
      throw new ForbiddenException('Access denied');
    }

    return true;
  }
}
