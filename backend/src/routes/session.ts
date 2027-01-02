import {Router} from 'express';
import {
  requireIdentity,
  type VerifyIdentity,
} from '../middleware/requireIdentity';

export function createSessionRouter(verifyIdentity: VerifyIdentity) {
  const router = Router();

  router.get('/session', requireIdentity(verifyIdentity), (_request, response) => {
    response.json({
      status: 'ok',
      firebaseUid: response.locals.firebaseUid,
    });
  });

  return router;
}