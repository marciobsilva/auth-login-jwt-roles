import { Injectable } from '@nestjs/common'
import { Customer } from 'src/domain/enterprise/entities/customer'

@Injectable()
export abstract class CustomerRepository {
  abstract create(customer: Customer): Promise<void>
  abstract findByEmail(email: string): Promise<Customer | undefined>
}
