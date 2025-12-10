import { Controller, Get, UseGuards } from '@nestjs/common'
import { Role } from 'generated/prisma/enums'
import { Roles } from 'src/core/decorators/roles.decorator'
import { JwtAuthGUard } from 'src/infra/auth/jwt-auth.guard'

@Controller()
export class ProductsController {
  @UseGuards(JwtAuthGUard)
  @Roles([Role.CUSTOMER, Role.SALESMAN])
  @Get('/products')
  handle() {
    return {
      products: [],
    }
  }
}
