import { Injectable } from '@nestjs/common'
import { PrismaService } from '../prisma.service'
import { CustomerRepository } from 'src/domain/application/repositories/customer-repository'
import { Customer } from 'src/domain/enterprise/entities/customer'
import { CustomerMapper } from '../mappers/customer-mapper'

@Injectable()
export class PrismaCustomerRepository implements CustomerRepository {
  constructor(private prisma: PrismaService) {}

  async create(customer: Customer) {
    const data = CustomerMapper.toPrisma(customer)
    await this.prisma.user.create({ data })
  }

  async findByEmail(email: string): Promise<Customer | undefined> {
    const prismaCustomer = await this.prisma.user.findUnique({
      where: { email },
    })

    if (!prismaCustomer) {
      return undefined
    }

    return CustomerMapper.toDomain(prismaCustomer)
  }
}
