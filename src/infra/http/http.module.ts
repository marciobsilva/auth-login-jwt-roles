import { Module } from '@nestjs/common'
import { CreateCustomerUseCase } from 'src/domain/application/use-cases/create-customer'
import { DatabaseModule } from '../database/database.module'
import { AuthModule } from '../auth/auth.module'
import { ProductsController } from './controllers/products-controller'
import { CreateProductsController } from './controllers/create-products.controller'
import { LoginController } from './controllers/login/login.controller'
import { RegisterController } from './controllers/register/register.controller'

@Module({
  imports: [DatabaseModule, AuthModule],
  controllers: [
    LoginController,
    RegisterController,
    ProductsController,
    CreateProductsController,
  ],
  providers: [CreateCustomerUseCase],
})
export class HttpModule {}
