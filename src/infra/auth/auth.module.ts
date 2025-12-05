import 'dotenv/config'
import { Module } from '@nestjs/common'
import { JwtModule } from '@nestjs/jwt'
import { AuthService } from './auth.service'
import { AuthController } from '../http/controllers/auth-controller'
import { CustomerRepository } from 'src/domain/application/repositories/customer-repository'
import { PrismaCustomerRepository } from '../database/prisma/repositories/prisma-customer-repository'
import { DatabaseModule } from '../database/database.module'

@Module({
  imports: [
    DatabaseModule,
    JwtModule.register({
      global: true,
      secret: process.env.SECRET,
      signOptions: { expiresIn: '60s' },
    }),
  ],
  providers: [
    AuthService,
    { provide: CustomerRepository, useClass: PrismaCustomerRepository },
  ],
  controllers: [AuthController],
})
export class AuthModule {}
