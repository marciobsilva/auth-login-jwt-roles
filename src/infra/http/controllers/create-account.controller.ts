import { Body, Controller, HttpCode, HttpStatus, Post } from '@nestjs/common'
import { CreateCustomerUseCase } from 'src/domain/application/use-cases/create-customer'

interface CreateAccountRequest {
  name: string
  email: string
  password: string
}

@Controller('/register')
export class CreateAccountController {
  constructor(private createCustomer: CreateCustomerUseCase) {}

  @Post()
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
