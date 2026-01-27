import { Controller, Post, UseGuards } from '@nestjs/common'
import { ApiBearerAuth, ApiOperation } from '@nestjs/swagger'
import { Role } from 'generated/prisma/enums'
import { Roles } from 'src/core/decorators/roles.decorator'
import { AuthService } from 'src/infra/auth/auth.service'
import { JwtAuthGUard } from 'src/infra/auth/jwt-auth.guard'

@Controller()
export class CreateProductsController {
  constructor(private authService: AuthService) {}

  @UseGuards(JwtAuthGUard)
  @Roles([Role.SALESMAN])
  @Post('/products')
  @ApiBearerAuth('jwt')
  @ApiOperation({ summary: 'Simula cadastro de produto apenas por SALESMAN' })
  handle() {
    return {
      products: [],
    }
  }
}
