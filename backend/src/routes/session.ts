import {Router} from 'express';

type VerifyIdentity = (token: string) => Promise<void>;

export function createSessionRouter(verifyIdentity: VerifyIdentity) {
  const router = Router();

  router.get('/session', async (request, response) => {
    // This first version is only for local development.
    if (process.env.APP_ENV !== 'development') {
      return response.sendStatus(404);
    }

    const authorization = request.get('Authorization');
    const match = /^Bearer (\S+)$/.exec(authorization ?? '');

    if (!match) {
      return response.status(401).json({message: 'Sign-in required'});
    }

    try {
      await verifyIdentity(match[1]);
      return response.json({status: 'ok'});
    } catch {
      return response.status(401).json({message: 'Unable to verify sign-in'});
    }
  });

  return router;
}