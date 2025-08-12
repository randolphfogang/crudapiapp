import {post, requestBody} from '@loopback/rest';
import {repository} from '@loopback/repository';
import {UserRepository} from '../repositories';
import {PasswordResetService} from '../service/password-reset.service';

export class PasswordResetController {
  constructor(
    @repository(UserRepository)
    private userRepo: UserRepository,
    private passwordResetService: PasswordResetService,
  ) {}

  @post('/request-password-reset')
  async requestReset(
    @requestBody() body: {email: string},
  ): Promise<{message: string}> {
    const user = await this.userRepo.findOne({where: {email: body.email}});
    if (!user) throw new Error('Utilisateur non trouvé');

    await this.passwordResetService.createResetToken(user.id);

    return {message: 'Lien de réinitialisation envoyé par e-mail (mock)'};
  }

  @post('/reset-password')
  async resetPassword(
    @requestBody() body: {token: string; newPassword: string},
  ): Promise<{message: string}> {
    const message = await this.passwordResetService.resetPassword(
      body.token,
      body.newPassword,
    );

    return {message};
  }
}
