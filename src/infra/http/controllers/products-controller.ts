import { Controller, Get, UseGuards } from '@nestjs/common'
import { AuthService } from 'src/infra/auth/auth.service'
import { JwtAuthGUard } from 'src/infra/auth/jwt-auth.guard'

@Controller()
export class ProductsController {
  constructor(private authService: AuthService) {}

  @UseGuards(JwtAuthGUard)
  @Get('/products')
  handle() {
    return {
      products: [],
    }
  }
}
