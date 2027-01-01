export class EmailVerificationRequired extends Error {
  constructor() {
    super('Email verification is required');
    this.name = 'EmailVerificationRequired';
  }
}