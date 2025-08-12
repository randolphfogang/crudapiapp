import {sign, verify} from 'jsonwebtoken';
// import {injectable} from '@loopback/core';
import jwt from 'jsonwebtoken';
import {injectable, BindingScope} from '@loopback/core';
import {TokenService} from '@loopback/authentication';
import {promisify} from 'util';
@injectable()
export class JWTService {
  private secret: string = 'votre_secret'; // Changez cela par une clé secrète plus complexe
  generateToken(userId: string) {
    return sign({id: userId}, this.secret, {expiresIn: '1h'});
  }
  verifyToken(token: string) {
    return verify(token, this.secret);
  }
}
