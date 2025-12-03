import { Injectable, UnauthorizedException } from '@nestjs/common'
import { JwtService } from '@nestjs/jwt'
import { Encrypter } from 'src/core/crypt/encrypter'
import { CustomerRepository } from 'src/domain/application/repositories/customer-repository'

@Injectable()
export class AuthService {
  constructor(
    private customerRepository: CustomerRepository,
    private jwtService: JwtService,
  ) {}

  async singIn(
    email: string,
    password: string,
  ): Promise<{ access_token: string }> {
    const user = await this.customerRepository.findByEmail(email)

    if (!user) {
      throw new UnauthorizedException()
    }

    const passwordIsValid = await Encrypter.compare(password, user.password)

    if (!passwordIsValid) {
      throw new UnauthorizedException()
    }

    const payload = { sub: user.id }

    return {
      access_token: await this.jwtService.signAsync(payload),
    }
  }
}
