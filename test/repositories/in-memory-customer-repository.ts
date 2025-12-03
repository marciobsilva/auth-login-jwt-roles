import { Injectable } from '@nestjs/common'
import { Customer } from 'src/domain/enterprise/entities/customer'
import { CustomerRepository } from 'src/domain/application/repositories/customer-repository'

Injectable()
export class InMemoryCustomerRepository implements CustomerRepository {
  public items: Customer[] = []

  create(customer: Customer) {
    this.items.push(customer)

    return Promise.resolve()
  }

  findByEmail(email: string): Promise<Customer | undefined> {
    const customer = this.items.find((customer) => customer.email === email)
    return Promise.resolve(customer)
  }
}
