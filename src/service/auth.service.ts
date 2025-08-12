import {UserRepository} from '../repositories';
import {User} from '../models';
import * as bcrypt from 'bcrypt';
import {inject} from '@loopback/core';
import {genSalt, hash, } from 'bcrypt';
import {injectable, BindingScope} from '@loopback/core';
import {repository} from '@loopback/repository';
import { JWTService } from '@loopback/authentication-jwt';
import jwt from 'jsonwebtoken';
@injectable({scope: BindingScope.TRANSIENT})@injectable({scope: BindingScope.TRANSIENT})
export class AuthService {
  //
  //  async validateCredentials(email: string, password: string): Promise<boolean> {
  //   // Logique de validation simulée
  //   return email === 'admin@example.com' && password === '123456';
  // }
    constructor(
    @inject('repositories.UserRepository')
    public userRepo: UserRepository,
    @inject('services.JWTService')
    public jwtService: JWTService
  ) {}

  async login(email: string, password: string): Promise<string> {
    const user = await this.userRepo.findOne({where: {email}});
    if (!user) throw new Error('Utilisateur introuvable');

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) throw new Error('Mot de passe incorrect');

    return this.jwtService.generateToken(User.getIdOf(user));
  }
   async register(email: string, password: string): Promise<any> {
    // logique d’enregistrement
    const hashedPassword = await bcrypt.hash(password, 10);
  }

  async validateUser(email: string, password: string): Promise<any> {
    // logique de validation utilisateur
  }
}

