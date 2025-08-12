import {Entity, model, property} from '@loopback/repository';

@model()
export class PasswordResetToken extends Entity {
  @property({
    type: 'string',
    id: true,
    generated: false,
  })
  id?: string;

  @property({
    type: 'string',
    required: true,
  })
  userId: string;

  @property({
    type: 'string',
    required: true,
  })
  token: string;

  @property({
    type: 'date',
    required: true,
  })
  expiresAt: Date;

  @property({
    type: 'string',
    required: true,
  })
  newPassword: string;

  constructor(data?: Partial<PasswordResetToken>) {
    super(data);
  }
}

export interface PasswordResetTokenRelations {
  // navigational properties (si tu veux relier à User plus tard)
}

export type PasswordResetTokenWithRelations = PasswordResetToken &
  PasswordResetTokenRelations;
