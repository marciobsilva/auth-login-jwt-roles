import { Injectable } from '@nestjs/common'
import { PrismaPg } from '@prisma/adapter-pg'
import { PrismaClient } from '../../../../generated/prisma/client'
import { EnvService } from 'src/infra/env/env-service'

@Injectable()
export class PrismaService extends PrismaClient {
  constructor(envService: EnvService) {
    const connectionString = `${envService.get('DATABASE_URL')}`

    const adapter = new PrismaPg({ connectionString })
    super({ adapter })
  }
}
