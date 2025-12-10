import { Controller, Get, UseGuards } from '@nestjs/common'
import { Roles } from 'src/core/decorators/roles.decorator'
import { AuthService } from 'src/infra/auth/auth.service'
import { JwtAuthGUard } from 'src/infra/auth/jwt-auth.guard'

@Controller()
export class ProductsController {
  constructor(private authService: AuthService) {}

  @UseGuards(JwtAuthGUard)
  @Roles(['admin', 'manager'])
  @Get('/products')
  handle() {
    return {
      products: [],
    }
  }
}
