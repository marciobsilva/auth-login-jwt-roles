import { Module } from '@nestjs/common'
import { CreateAccountController } from './controllers/create-account.controller'
import { CreateCustomerUseCase } from 'src/domain/application/use-cases/create-customer'
import { DatabaseModule } from '../database/database.module'
import { AuthController } from './controllers/auth-controller'
import { AuthModule } from '../auth/auth.module'
import { ProductsController } from './controllers/products-controller'
import { CreateProductsController } from './controllers/create-products.controller'

@Module({
  imports: [DatabaseModule, AuthModule],
  controllers: [
    CreateAccountController,
    AuthController,
    ProductsController,
    CreateProductsController,
  ],
  providers: [CreateCustomerUseCase],
})
export class HttpModule {}
