import {EmailVerificationRequired} from '../services/identityPolicy';
import type {NextFunction, Request, Response} from 'express';

export type VerifyIdentity = (token: string) => Promise<{uid: string}>;

export function requireIdentity(verifyIdentity: VerifyIdentity) {
  return async (request: Request, response: Response, next: NextFunction) => {
    // This first version is only for local development.
    if (process.env.APP_ENV !== 'development') {
      response.sendStatus(404);
      return;
    }

    const authorization = request.get('Authorization');
    const match = /^Bearer (\S+)$/.exec(authorization ?? '');

    if (!match) {
      response.status(401).json({message: 'Sign-in required'});
      return;
    }

    try {
      const identity = await verifyIdentity(match[1]);

      // Later route handlers can use the identity verified by Firebase.
      response.locals.firebaseUid = identity.uid;
      next();
    } catch (error) {
      if (error instanceof EmailVerificationRequired) {
        response.status(403).json({code: 'EMAIL_VERIFICATION_REQUIRED'});
        return;
      }
      response.status(401).json({message: 'Unable to verify sign-in'});
    }
  };
}
