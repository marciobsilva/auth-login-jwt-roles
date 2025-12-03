import 'dotenv/config';
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth-controller';

import { InMemoryCustomerRepository } from 'test/repositories/in-memory-customer-repository';

@Module({
  imports: [
    JwtModule.register({
      global: true,
      secret: process.env.SECRET,
      signOptions: { expiresIn: '60s' },
    }),
  ],
  providers: [AuthService, InMemoryCustomerRepository],
  controllers: [AuthController],
})
export class AuthModule {}
