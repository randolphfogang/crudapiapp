// import {post, requestBody} from '@loopback/rest';
// import {repository} from '@loopback/repository';
// import {UserRepository} from '../repositories';
// import {v4 as uuidv4} from 'uuid';

// export class AuthController {
//   constructor(
//     @repository(UserRepository)
//     public userRepository: UserRepository,
//   ) {}

//   @post('/forgot-password')
//   async forgotPassword(
//     @requestBody() body: {email: string},
//   ): Promise<{message: string}> {
//     const user = await this.userRepository.findOne({where: {email: body.email}});
//     if (!user) {
//       return {message: 'Si cet email existe, un lien de réinitialisation sera envoyé.'};
//     }

//     // Générer un token temporaire
//     const resetToken = uuidv4();

//     // TODO: Envoyer resetToken par email avec un lien frontend
//     return {message: 'Lien de réinitialisation envoyé à votre email.'};
//   }
// }
