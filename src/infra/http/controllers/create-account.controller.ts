import {
  BadRequestException,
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
import { CustomerRepository } from 'src/domain/application/repositories/customer-repository'

const createAccountRequest = z.object({
  name: z.string(),
  email: z.email(),
  password: z.string(),
})

type CreateAccountRequest = z.infer<typeof createAccountRequest>

@Controller('/register')
export class CreateAccountController {
  constructor(
    private createCustomer: CreateCustomerUseCase,
    private customerRepository: CustomerRepository,
  ) {}

  @Post()
  @UsePipes(new ZodValidationPipe(createAccountRequest))
  @HttpCode(HttpStatus.CREATED)
  async handle(@Body() body: CreateAccountRequest) {
    const { name, email, password } = body

    const accountEmailAlreadyExists =
      await this.customerRepository.findByEmail(email)

    if (accountEmailAlreadyExists) {
      throw new BadRequestException('Email already exists')
    }

    await this.createCustomer.execute({
      name,
      email,
      password,
    })
  }
}
