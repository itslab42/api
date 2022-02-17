import { getModelForClass, prop, ReturnModelType } from '@typegoose/typegoose'
import { Types } from 'mongoose'

//@Todo = needs urgent improvement
class Location {
  @prop({
    required: true,
    type: String,
    trim: true,
    minlength: 3,
    maxlength: 16
  })
  public name: string

  @prop({
    required: true,
    type: String,
    trim: true
  })
  public group: string

  @prop({
    type: String,
    default: 'default'
  })
  public preset: string

  @prop({
    type: String,
    required: true,
    default: 'Mikrotik'
  })
  public device: string

  @prop({
    type: String,
    required: true,
    default: 'airbnb'
  })
  public type: string

  @prop({
    type: String,
    required: true,
    validate: /^[0-9a-fA-F]{24}$/
  })
  public owner: string

  public static async findByOwner(
    this: ReturnModelType<typeof Location>,
    owner: Types.ObjectId
  ) {
    return this.find({ owner }).exec()
  }
}

export const LocationModel = getModelForClass(Location)
