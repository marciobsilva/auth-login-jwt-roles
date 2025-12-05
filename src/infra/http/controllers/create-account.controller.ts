import {
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  Post,
  UsePipes,
} from '@nestjs/common'
import { CreateCustomerUseCase } from 'src/domain/application/use-cases/create-customer'
import { z } from 'zod'
import { ZodValidationPipe } from '../pipes/zod-validation-pipe'

const createAccountRequest = z.object({
  name: z.string(),
  email: z.email(),
  password: z.string(),
})

type CreateAccountRequest = z.infer<typeof createAccountRequest>

@Controller('/register')
export class CreateAccountController {
  constructor(private createCustomer: CreateCustomerUseCase) {}

  @Post()
  @UsePipes(new ZodValidationPipe(createAccountRequest))
  @HttpCode(HttpStatus.CREATED)
  async handle(@Body() body: CreateAccountRequest) {
    const { name, email, password } = body

    await this.createCustomer.execute({
      name,
      email,
      password,
    })
  }
}
