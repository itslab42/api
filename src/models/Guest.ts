import { getModelForClass, prop } from '@typegoose/typegoose'

export class Guest {
  @prop({
    required: true,
    type: String,
    trim: true,
    minlength: 3
  })
  public name: string

  @prop({
    index: true,
    unique: true,
    validate: /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/
  })
  public email: string

  @prop({
    index: true,
    unique: true
  })
  public number: string

  @prop({
    type: String,
    required: true,
    validate: /^((?:[a-fA-F0-9]{2}[:.-]){5}[a-fA-F0-9]{2})$/
  })
  public mac: string

  @prop({
    type: String,
    required: true,
    validate: /^[0-9a-fA-F]{24}$/
  })
  public user: string

  @prop({
    type: Array,
    required: true
  })
  public fields: { [key: string]: string }
}

export const GuestModel = getModelForClass(Guest)
