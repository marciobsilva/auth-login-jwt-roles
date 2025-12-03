import { Module } from '@nestjs/common'
import { AuthModule } from './infra/auth/auth.module'
import { HttpModule } from './infra/http/http.module'
import { CustomerRepository } from './domain/application/repositories/customer-repository'
import { DatabaseModule } from './infra/database/database.module'
import { PrismaCustomerRepository } from './infra/database/prisma/repositories/prisma-customer-repository'

@Module({
  imports: [AuthModule, HttpModule, DatabaseModule],
  providers: [
    { provide: CustomerRepository, useClass: PrismaCustomerRepository },
  ],
})
export class AppModule {}
