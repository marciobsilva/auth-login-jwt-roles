import {
  CanActivate,
  ExecutionContext,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common'
import { Reflector } from '@nestjs/core'
import { AuthGuard } from '@nestjs/passport'
import { Request } from 'express'
import { Roles } from 'src/core/decorators/roles.decorator'
import { PrismaService } from '../database/prisma/prisma.service'
import { Role } from 'generated/prisma/enums'

interface AuthRequest extends Request {
  user: {
    sub: string
  }
}

@Injectable()
export class JwtAuthGUard extends AuthGuard('jwt') implements CanActivate {
  constructor(
    private reflector: Reflector,
    private prisma: PrismaService,
  ) {
    super()
  }

  matchRoles(roles: string[], userRole: Role): boolean {
    return roles.includes(String(userRole))
  }

  async canActivate(context: ExecutionContext): Promise<boolean> {
    await super.canActivate(context)

    const roles = this.reflector.get(Roles, context.getHandler())

    if (!roles) {
      return true
    }

    const request = context.switchToHttp().getRequest<AuthRequest>()

    const idUser = request.user.sub

    const user = await this.prisma.user.findUnique({ where: { id: idUser } })

    if (!user) {
      throw new NotFoundException()
    }

    const userAuthorized = this.matchRoles(roles, user.role)

    if (!userAuthorized) {
      throw new UnauthorizedException()
    }

    return true
  }
}
