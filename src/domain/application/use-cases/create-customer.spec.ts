import { InMemoryCustomerRepository } from 'test/repositories/in-memory-customer-repository'
import { CreateCustomerUseCase } from './create-customer'

describe('CreateCustomerUseCase', () => {
  let customerRepository: InMemoryCustomerRepository
  let createCustomer: CreateCustomerUseCase

  it('should be able create a new customer', async () => {
    customerRepository = new InMemoryCustomerRepository()
    createCustomer = new CreateCustomerUseCase(customerRepository)

    await createCustomer.execute({
      name: 'Márcio',
      email: 'marcio.com',
      password: '123456',
    })

    expect(customerRepository.items).toHaveLength(1)
  })
})
