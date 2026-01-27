import { Customer } from 'src/domain/enterprise/entities/customer'
import { InMemoryCustomerRepository } from 'test/repositories/in-memory-customer-repository'
import { AuthService } from './auth.service'
import { JwtService } from '@nestjs/jwt'
import { Encrypter } from 'src/core/crypt/encrypter'

describe('AuthService', () => {
  let customerRepository: InMemoryCustomerRepository
  let authService: AuthService
  let jwtService: JwtService

  it('should be login', async () => {
    customerRepository = new InMemoryCustomerRepository()
    jwtService = new JwtService({
      secret: 'TESTING',
    })
    authService = new AuthService(customerRepository, jwtService)

    const hashedPassword = await Encrypter.hash('123456')

    await customerRepository.create(
      Customer.create({
        name: 'Márcio Silva',
        email: 'marcio.mcbs@gmail.com',
        password: hashedPassword,
      }),
    )

    const response = await authService.singIn('marcio.mcbs@gmail.com', '123456')

    expect(response.access_token).toBeTruthy()
  })
})
