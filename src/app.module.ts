import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { AuthModule } from './infra/auth/auth.module'
import { HttpModule } from './infra/http/http.module'
import { CustomerRepository } from './domain/application/repositories/customer-repository'
import { DatabaseModule } from './infra/database/database.module'
import { PrismaCustomerRepository } from './infra/database/prisma/repositories/prisma-customer-repository'
import { envSchema } from './infra/env/env-schema'
import { EnvModule } from './infra/env/env.module'

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      validate: (env) => envSchema.parse(env),
    }),
    AuthModule,
    HttpModule,
    DatabaseModule,
    EnvModule,
  ],
  providers: [
    { provide: CustomerRepository, useClass: PrismaCustomerRepository },
  ],
})
export class AppModule {}
