import {Entity, model, property} from '@loopback/repository';
import {v4 as uuidv4} from 'uuid';
@model()
export class User extends Entity {
  @property({
    type: 'string',
    id: true,
    generated: false,
    default: ()=> uuidv4()
  })
  id: string;

  @property({
    type: 'string',
    required: true,
  })
  email: string;

  @property({
    type: 'string',
    required: true,
  })
  password: string;


  constructor(data?: Partial<User>) {
    super(data);
  }
}

export interface UserRelations {
  // describe navigational properties here
}

export type UserWithRelations = User & UserRelations;
