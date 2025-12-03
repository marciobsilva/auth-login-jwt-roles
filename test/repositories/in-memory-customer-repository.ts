import { Injectable } from '@nestjs/common';
import { Customer } from 'src/domain/enterprise/entities/customer';
import { CustomerRepository } from 'src/infra/database/repositories/customer-repository';

Injectable();
export class InMemoryCustomerRepository implements CustomerRepository {
  customerInit = Customer.create(
    {
      name: 'Márcio',
      email: 'marcio.com',
      password: '123456',
    },
    'user-init-0',
  );

  private items: Customer[] = [this.customerInit];

  findOne(email: string): Promise<Customer | undefined> {
    const customer = this.items.find((customer) => customer.email === email);
    return Promise.resolve(customer);
  }
}
