import { Prisma, User as PrismaUser } from 'generated/prisma/browser'
import { Customer } from 'src/domain/enterprise/entities/customer'

export class CustomerMapper {
  static toPrisma(customer: Customer): Prisma.UserUncheckedCreateInput {
    return {
      id: customer.id,
      name: customer.name,
      email: customer.email,
      password: customer.password,
    }
  }

  static toDomain(raw: PrismaUser): Customer {
    return Customer.create(
      {
        name: raw.name,
        email: raw.email,
        password: raw.password,
      },
      raw.id,
    )
  }
}
