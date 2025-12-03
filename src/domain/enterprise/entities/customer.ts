import { Entity } from 'src/core/entities/entity'

export interface CustomerProps {
  name: string
  email: string
  password: string
}

export class Customer extends Entity<CustomerProps> {
  get name() {
    return this.props.name
  }

  get email() {
    return this.props.email
  }

  get password() {
    return this.props.password
  }

  static create(props: CustomerProps, id?: string) {
    const customer = new Customer(props, id)

    return customer
  }
}
