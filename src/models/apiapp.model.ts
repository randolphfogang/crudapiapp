import {Entity, model, property} from '@loopback/repository';

@model()
export class Apiapp extends Entity {
  @property({
    type: 'string',
    id: true,
    generated: true,
  })
  id: string;

  @property({
    type: 'string',
    required: true,
  })
  title: string;

  @property({
    type: 'string',
  })
  description?: string;

  @property({
    type: 'boolean',
    required: true,
  })
  isDone: boolean;


  constructor(data?: Partial<Apiapp>) {
    super(data);
  }
}

export interface ApiappRelations {
  // describe navigational properties here
}

export type ApiappWithRelations = Apiapp & ApiappRelations;
