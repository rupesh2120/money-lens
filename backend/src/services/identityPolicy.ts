export class EmailVerificationRequired extends Error {}

type IdentityClaims = {
  signInProvider: string;
  emailVerified?: boolean;
};

export function allowUnverifiedTestUser(
  environment: string | undefined,
  setting: string | undefined,
): boolean {
  return environment === 'development' && setting === 'true';
}

export function requireVerifiedEmailForPassword(claims: IdentityClaims): void {
  if (claims.signInProvider === 'password' && claims.emailVerified !== true) {
    throw new EmailVerificationRequired('Email verification required');
  }
}
