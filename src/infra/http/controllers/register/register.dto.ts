import { ApiProperty } from '@nestjs/swagger'

export class RegisterDto {
  @ApiProperty({ example: 'John Doe' })
  name: string

  @ApiProperty({ example: 'johndoe@email.com' })
  email: string

  @ApiProperty({ example: '123456' })
  password: string
}
