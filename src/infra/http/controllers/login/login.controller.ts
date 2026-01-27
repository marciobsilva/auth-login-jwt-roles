import { Body, Controller, Post, UsePipes } from '@nestjs/common'
import { AuthService } from 'src/infra/auth/auth.service'
import { z } from 'zod'
import { ApiBody, ApiOperation, ApiTags } from '@nestjs/swagger'
import { LoginDto } from './login.dto'
import { ZodValidationPipe } from '../../pipes/zod-validation-pipe'

const authRequestSchema = z.object({
  email: z.email(),
  password: z.string(),
})

type AuthRequestSchema = z.infer<typeof authRequestSchema>

@ApiTags('Auth')
@Controller()
export class LoginController {
  constructor(private authService: AuthService) {}

  @Post('/signin')
  @ApiOperation({ summary: 'Realiza login do usuário' })
  @UsePipes(new ZodValidationPipe(authRequestSchema))
  @ApiBody({ type: LoginDto })
  async handle(@Body() body: AuthRequestSchema) {
    const { email, password } = body

    const result = await this.authService.singIn(email, password)

    return {
      access_token: result.access_token,
    }
  }
}
