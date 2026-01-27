import { BadRequestException, Injectable } from '@nestjs/common'
import {
  Customer,
  CustomerProps,
} from 'src/domain/enterprise/entities/customer'
import { CustomerRepository } from 'src/domain/application/repositories/customer-repository'
import { Encrypter } from 'src/core/crypt/encrypter'

@Injectable()
export class CreateCustomerUseCase {
  constructor(private customerRepository: CustomerRepository) {}

  async execute({ name, email, password }: CustomerProps) {
    const hash = await Encrypter.hash(password)

    const accountEmailAlreadyExists =
      await this.customerRepository.findByEmail(email)

    if (accountEmailAlreadyExists) {
      throw new BadRequestException('Email already exists')
    }

    const customer = Customer.create({ name, email, password: hash })

    await this.customerRepository.create(customer)
  }
}
