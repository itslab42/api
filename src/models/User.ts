import { getModelForClass, prop } from '@typegoose/typegoose'
import { UserRole, UserStatus } from '@typings/enum'

export class User {
  @prop({
    required: true,
    type: String,
    unique: true,
    trim: true,
    minlength: 3,
    maxlength: 16
  })
  public username: string

  @prop({ default: UserRole.USER, enum: UserRole })
  public role: number

  @prop({ default: UserStatus.ACTIVE, enum: UserStatus })
  public status: number

  @prop({
    required: true,
    index: true,
    unique: true,
    validate: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/
  })
  public email: string

  @prop({ required: true })
  public password: string

  @prop({ default: Math.random().toString(32).substring(2) })
  public secret: string
}

export const UserModel = getModelForClass(User)
