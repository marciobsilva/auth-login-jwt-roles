import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { AuthGuard } from '@nestjs/passport'
import { Roles } from 'src/core/decorators/roles.decorator'

@Injectable()
export class JwtAuthGUard extends AuthGuard('jwt') implements CanActivate {
  constructor(private reflector: Reflector) {
    super()
  }

  matchRoles(roles: string[], userRoles: string[]): boolean {
    return roles.some((role) => userRoles.includes(role))
  }

  canActivate(context: ExecutionContext): boolean {
    const roles = this.reflector.get(Roles, context.getHandler())

    if (!roles) {
      return true
    }

    // const request = context.switchToHttp().getRequest()

    // const user = request.sub

    const userAuthorized = this.matchRoles(roles, ['manager'])

    if (!userAuthorized) {
      throw new UnauthorizedException()
    }

    return true
  }
}
