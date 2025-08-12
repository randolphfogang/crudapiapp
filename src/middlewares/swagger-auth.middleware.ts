import {MiddlewareContext,  Next} from '@loopback/rest';
import {inject} from '@loopback/core';
import {JWTService} from '../service/jwt.service';
export const myMiddleware = async (
  context: MiddlewareContext,
  next: Next,
) => {
  const {request, response} = context;
  // Ton code ici
  await next();
};
