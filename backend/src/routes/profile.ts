import {Router} from 'express';
import {
  requireIdentity,
  type VerifyIdentity,
} from '../middleware/requireIdentity';
import type {UserProfile} from '../services/userProfile';

type LoadProfile = (firebaseUid: string) => Promise<UserProfile>;

export function createProfileRouter(
  verifyIdentity: VerifyIdentity,
  loadProfile: LoadProfile,
) {
  const router = Router();

  router.get(
    '/me',
    requireIdentity(verifyIdentity),
    async (_request, response) => {
      try {
        const profile = await loadProfile(response.locals.firebaseUid);
        response.json(profile);
      } catch {
        response.status(503).json({
          message: 'Unable to load profile',
        });
      }
    },
  );

  return router;
}