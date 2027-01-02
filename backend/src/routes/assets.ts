import {Router} from 'express';
import {
  requireIdentity,
  type VerifyIdentity,
} from '../middleware/requireIdentity';
import type {UserProfile} from '../services/userProfile';
import type {AssetListResult} from '../services/assetList';

type LoadProfile = (firebaseUid: string) => Promise<UserProfile>;
type LoadAssets = (userId: string) => Promise<AssetListResult>;

export function createAssetsRouter(
  verifyIdentity: VerifyIdentity,
  loadProfile: LoadProfile,
  loadAssets: LoadAssets,
) {
  const router = Router();

  router.get(
    '/assets',
    requireIdentity(verifyIdentity),
    async (_request, response) => {
      try {
        const profile = await loadProfile(response.locals.firebaseUid);
        const result = await loadAssets(profile.id);

        response.json(result);
      } catch {
        response.status(503).json({
          message: 'Unable to load assets',
        });
      }
    },
  );

  return router;
}