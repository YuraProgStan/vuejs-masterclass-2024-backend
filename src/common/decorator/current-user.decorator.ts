import { createParamDecorator, ExecutionContext } from '@nestjs/common';
import { UserEntity } from '@db/index';
import { Request } from 'express';

interface RequestWithUser extends Request {
  user: UserEntity;
}

export const CurrentUser = createParamDecorator(
  (_: unknown, ctx: ExecutionContext): UserEntity => {
    const request = ctx.switchToHttp().getRequest<RequestWithUser>();
    return request.user;
  },
);
