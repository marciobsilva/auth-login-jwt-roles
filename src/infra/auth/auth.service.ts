import { Injectable, UnauthorizedException } from '@nestjs/common'
import { InMemoryCustomerRepository } from 'test/repositories/in-memory-customer-repository'
import { JwtService } from '@nestjs/jwt'

@Injectable()
export class AuthService {
  constructor(
    private inMemoryCustomerRepository: InMemoryCustomerRepository,
    private jwtService: JwtService,
  ) {}

  async singIn(
    email: string,
    password: string,
  ): Promise<{ access_token: string }> {
    const user = await this.inMemoryCustomerRepository.findOne(email)

    if (user?.password !== password) {
      throw new UnauthorizedException()
    }

    const payload = { sub: user.id }

    return {
      access_token: await this.jwtService.signAsync(payload),
    }
  }
}
