import { Module } from '@nestjs/common'
import { CreateAccountController } from './controllers/create-account.controller'
import { CreateCustomerUseCase } from 'src/domain/application/use-cases/create-customer'
import { CustomerRepository } from 'src/domain/application/repositories/customer-repository'
import { PrismaCustomerRepository } from '../database/prisma/repositories/prisma-customer-repository'
import { DatabaseModule } from '../database/database.module'

@Module({
  imports: [DatabaseModule],
  controllers: [CreateAccountController],
  providers: [
    CreateCustomerUseCase,
    { provide: CustomerRepository, useClass: PrismaCustomerRepository },
  ],
})
export class HttpModule {}
