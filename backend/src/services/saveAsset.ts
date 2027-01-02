import mongoose from 'mongoose';
import {Asset} from '../models/asset';
import {AssetSaveRequest} from '../models/assetSaveRequest';
import {Valuation} from '../models/valuation';
import type {ValidatedAssetInput} from './validateCreateAsset';

export class AssetSaveConflict extends Error {}

export type SaveAssetResult = {
  id: string;
};

function makeFingerprint(input: ValidatedAssetInput): string {
  return JSON.stringify({
    type: input.type,
    name: input.name,
    institution: input.institution ?? null,
    currentValuePaise: input.currentValuePaise.toString(),
    investedAmountPaise: input.investedAmountPaise?.toString() ?? null,
    valuationDate: input.valuationDate,
  });
}

export async function saveAsset(
  userId: string,
  key: string,
  input: ValidatedAssetInput,
): Promise<SaveAssetResult> {
  const fingerprint = makeFingerprint(input);

  // Make sure the collection and its unique index exist before saving.
  await Promise.all([
    Asset.init(),
    Valuation.init(),
    AssetSaveRequest.init(),
  ]);

  async function readPrevious(): Promise<SaveAssetResult | null> {
    const previous = await AssetSaveRequest.findOne({userId, key});

    if (!previous) return null;

    if (previous.fingerprint !== fingerprint) {
      throw new AssetSaveConflict('Save key already used');
    }

    return {id: previous.assetId.toString()};
  }

  const previous = await readPrevious();

  if (previous) return previous;

  const session = await mongoose.startSession();

  try {
    const result = await session.withTransaction(async () => {
      const existing = await AssetSaveRequest.findOne({
        userId,
        key,
      }).session(session);

      if (existing) {
        if (existing.fingerprint !== fingerprint) {
          throw new AssetSaveConflict('Save key already used');
        }

        return {id: existing.assetId.toString()};
      }

      const [asset] = await Asset.create(
        [
          {
            userId,
            type: input.type,
            name: input.name,
            institution: input.institution,
            investedAmountPaise: input.investedAmountPaise,
            currency: 'INR',
          },
        ],
        {session},
      );

      await Valuation.create(
        [
          {
            userId,
            assetId: asset._id,
            valuePaise: input.currentValuePaise,
            valuationDate: input.valuationDate,
            currency: 'INR',
            source: 'manual',
          },
        ],
        {session},
      );

      await AssetSaveRequest.create(
        [
          {
            userId,
            key,
            fingerprint,
            assetId: asset._id,
          },
        ],
        {session},
      );

      return {id: asset._id.toString()};
    });

    if (!result) {
      throw new Error('Asset save did not complete');
    }

    return result;
  } catch (error) {
    // Two matching requests might arrive at almost the same time.
    if (
      typeof error === 'object' &&
      error !== null &&
      'code' in error &&
      error.code === 11000
    ) {
      const saved = await readPrevious();

      if (saved) return saved;
    }

    throw error;
  } finally {
    await session.endSession();
  }
}