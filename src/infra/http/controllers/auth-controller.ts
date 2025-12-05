import { Body, Controller, Post, UsePipes } from '@nestjs/common'
import { AuthService } from 'src/infra/auth/auth.service'
import { z } from 'zod'
import { ZodValidationPipe } from '../pipes/zod-validation-pipe'

const authRequestSchema = z.object({
  email: z.email(),
  password: z.string(),
})

type AuthRequestSchema = z.infer<typeof authRequestSchema>

@Controller()
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('/signin')
  @UsePipes(new ZodValidationPipe(authRequestSchema))
  async handle(@Body() body: AuthRequestSchema) {
    const { email, password } = body

    const result = await this.authService.singIn(email, password)

    return {
      access_token: result.access_token,
    }
  }
}
