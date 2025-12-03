import { Body, Controller, Post } from '@nestjs/common'
import { AuthService } from 'src/infra/auth/auth.service'

@Controller()
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('/signin')
  async handle(@Body() body: { email: string; password: string }) {
    const { email, password } = body

    const result = await this.authService.singIn(email, password)

    return {
      access_token: result.access_token,
    }
  }
}
