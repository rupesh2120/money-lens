import express, {Router} from 'express';
import {
  requireIdentity,
  type VerifyIdentity,
} from '../middleware/requireIdentity';
import type {UserProfile} from '../services/userProfile';
import type {AssetListResult} from '../services/assetList';
import {
  AssetSaveConflict,
  saveAsset,
  type SaveAssetResult,
} from '../services/saveAsset';
import {
  validateCreateAsset,
  type ValidatedAssetInput,
} from '../services/validateCreateAsset';

type LoadProfile = (firebaseUid: string) => Promise<UserProfile>;
type LoadAssets = (userId: string) => Promise<AssetListResult>;

type SaveAsset = (
  userId: string,
  key: string,
  input: ValidatedAssetInput,
) => Promise<SaveAssetResult>;

export function createAssetsRouter(
  verifyIdentity: VerifyIdentity,
  loadProfile: LoadProfile,
  loadAssets: LoadAssets,
  save: SaveAsset = saveAsset,
) {
  const router = Router();
  const readJson = express.json({limit: '16kb'});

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

  router.post(
    '/assets',
    requireIdentity(verifyIdentity),

    // Read a small JSON request only after the user is authenticated.
    (request, response, next) => {
      readJson(request, response, error => {
        if (error) {
          response.status(400).json({message: 'Invalid request body'});
          return;
        }

        next();
      });
    },

    async (request, response) => {
      const key = request.get('Idempotency-Key');

      if (!key || !/^[A-Za-z0-9_-]{16,128}$/.test(key)) {
        response.status(400).json({message: 'Invalid save request key'});
        return;
      }

      let input: ValidatedAssetInput;

      try {
        input = validateCreateAsset(request.body);
      } catch {
        response.status(400).json({message: 'Invalid asset details'});
        return;
      }

      try {
        // The owner comes from the verified Firebase identity,
        // never from a user ID supplied by the mobile app.
        const profile = await loadProfile(response.locals.firebaseUid);
        const result = await save(profile.id, key, input);

        response.status(201).json(result);
      } catch (error) {
        if (error instanceof AssetSaveConflict) {
          response.status(409).json({
            message: 'This save key was already used for different details',
          });
          return;
        }

        response.status(503).json({message: 'Unable to save asset'});
      }
    },
  );

  return router;
}