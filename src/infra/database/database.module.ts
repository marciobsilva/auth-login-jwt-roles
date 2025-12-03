import { Module } from '@nestjs/common'
import { PrismaService } from './prisma/prisma.service'
import { CustomerRepository } from 'src/domain/application/repositories/customer-repository'
import { PrismaCustomerRepository } from './prisma/repositories/prisma-customer-repository'

@Module({
  providers: [
    PrismaService,
    { provide: CustomerRepository, useClass: PrismaCustomerRepository },
  ],
  exports: [PrismaService, CustomerRepository],
})
export class DatabaseModule {}
