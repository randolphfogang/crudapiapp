import {injectable} from '@loopback/core';
import {repository} from '@loopback/repository';
import {PasswordResetTokenRepository, UserRepository} from '../repositories';
import {PasswordResetToken} from '../models';
import * as crypto from 'crypto';
import * as bcrypt from 'bcryptjs';

@injectable()
export class PasswordResetService {
  constructor(
    @repository(PasswordResetTokenRepository)
    private passwordResetTokenRepo: PasswordResetTokenRepository,
    @repository(UserRepository)
    private userRepo: UserRepository,
  ) {}

  async createResetToken(userId: string): Promise<PasswordResetToken> {
    const token = crypto.randomBytes(32).toString('hex');

    const expiresAt = new Date();
    expiresAt.setHours(expiresAt.getHours() + 1); // Expire dans 1h

    const resetToken = await this.passwordResetTokenRepo.create({
      userId,
      token,
      expiresAt,
    });

    // 🔹 Ici tu peux envoyer un email à l’utilisateur
    console.log(`Lien de reset: http://localhost:3000/reset-password?token=${token}`);

    return resetToken;
  }

  async resetPassword(token: string, newPassword: string): Promise<string> {
    const resetToken = await this.passwordResetTokenRepo.findOne({where: {token}});
    if (!resetToken || resetToken.expiresAt < new Date()) {
      throw new Error('Token invalide ou expiré');
    }

    // Hash du nouveau mot de passe
    const hashedPassword = await bcrypt.hash(newPassword, 10);
    await this.userRepo.updateById(resetToken.userId, {password: hashedPassword});

    // Supprime le token après usage
    await this.passwordResetTokenRepo.deleteById(resetToken.id);

    return 'Mot de passe réinitialisé avec succès';
  }
}
