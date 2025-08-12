// import { AuthController } from './htmlcontroller';
// import { AuthController } from './forgotpassword.controller';
// import { TokenService } from '@loopback/authentication';
// import { JWTService } from './../service/jwt.service';
// import {post, requestBody} from '@loopback/rest';
// import {inject, service} from '@loopback/core';
// import {User} from '../models';
// import {UserRepository} from '../repositories/';
// import {repository} from '@loopback/repository';
// import {AuthService} from '../service/auth.service';

// export class AuthController {
//   constructor(
//      @repository(UserRepository)
//      public userRepository: UserRepository,
//     @service(AuthService)
//     public authService: AuthService,
//     // @inject('services.JWTService') private jwtService: JWTService,
//      @inject('services.JWTService') private JWTService: JWTService,
//   ) { }
//   @post('/register')
//   async register(@requestBody() userData: {email: string; password: string}): Promise<User> {
//     return this.authService.register(userData.email, userData.password);
//   }
//   @post('/login')
//    async login(@requestBody() userData: {email: string; password: string}): Promise<{token: string}> {
//      const user = await this.authService.validateUser(userData.email, userData.password);
//     if (!user) {
//       throw new Error('Email ou mot de passe invalide');
//      }
//      const token = this.JWTService.generateToken(user.id ? user.id : 'string');
//      return {token : String(token)};
//    }
//  }
//   async login(@requestBody() credentials: {email: string; password: string}) {
//     const user = await this.authService.validateUser(
//       credentials.email,
//       credentials.password,
//     );
//     if (!user) {
//       throw new Error('Email ou mot de passe invalide');
//     }

//     const token = this.authService.generateToken(user.id!);

//     return {token};
//   }
import {
  post,
  requestBody,
  HttpErrors,
  Response,
  RestBindings,
  get,
  param,
} from '@loopback/rest';
import {inject} from '@loopback/core';
// import {User, } from '../models';
import {UserRepository} from '../repositories';
import {repository} from '@loopback/repository';
import { UserService } from '@loopback/authentication';
// import {SecurityBindings, UserProfile} from '@loopback/security';
import { Credentials, UserServiceBindings } from '@loopback/authentication-jwt';
import {compare} from 'bcryptjs';
import {JWTService} from '../service/jwt.service';
import {User} from '../models';
import {hash} from 'bcryptjs';

export class AuthController {
  constructor(
    @repository(UserRepository) public userRepo: UserRepository,
    @inject(UserServiceBindings.USER_SERVICE)
    public userService: UserService<User, Credentials>,
    @inject('services.JWTService')
    public jwtService: JWTService,


  ) {}

  @post('/users/login')
  async login(
    @requestBody() credentials: {email: string; password: string},
  ): Promise<{token: string; userId: string}> {
    const foundUser = await this.userRepo.findOne({
      where: {email: credentials.email},
    });
    if (!foundUser) {
      throw new HttpErrors.Unauthorized('Utilisateur inconnu');
    }
    const passwordMatched = await compare(
      credentials.password,
      foundUser.password,
    );
    if (!passwordMatched) {
      throw new HttpErrors.Unauthorized('Mot de passe incorrect');
    }
    // Génération du JWT token
    const token = this.jwtService.generateToken(foundUser.id);
    return {token, userId: foundUser.id.toString()};
  }

  @post('/users/register')
  async postRegister(
    @requestBody() userData: {
      email: string;
      password: string;
    },
  ): Promise<{message: string}> {
    // Vérifier si l'utilisateur existe déjà
    const existingUser = await this.userRepo.findOne({
      where: {email: userData.email},
    });
    if (existingUser) {
      throw new HttpErrors.Conflict('Cet email est déjà utilisé');
    }
    // Hasher le mot de passe
    const hashedPassword = await hash(userData.password, 10);
    // Créer le nouvel utilisateur
    const newUser = await this.userRepo.create({
      email: userData.email,
      password: hashedPassword,
    });
    return {message: 'Inscription réussie'};
  }

  @post('/users/reset-password')
  async resetPassword(
    @requestBody() body: {email: string},
  ): Promise<{message: string}> {
    const user = await this.userRepo.findOne({
      where: {email: body.email},
    });
    if (!user) {
      throw new HttpErrors.NotFound('Email inconnu');
    }

    // TODO: Implémenter envoi email avec lien contenant token de reset
    // Simulons seulement un succès ici
    return {message: 'Email de réinitialisation envoyé (simulation)'};


  }
}
