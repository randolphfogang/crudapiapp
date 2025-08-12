export const PasswordHasherBindings = {
  ROUNDS: 'password.hasher.rounds',
};

export const TokenServiceConstants = {
  TOKEN_SECRET_VALUE: 'votre_cle_secrete_jwt', // changez pour une vraie clé secrète forte en prod
  TOKEN_EXPIRES_IN_VALUE: '600', // secondes (ex: 10 minutes)
};
