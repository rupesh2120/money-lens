import {Schema, model} from 'mongoose';

const assetSaveRequestSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    key: {
      type: String,
      required: true,
    },
    fingerprint: {
      type: String,
      required: true,
    },
    assetId: {
      type: Schema.Types.ObjectId,
      ref: 'Asset',
      required: true,
    },
  },
  {timestamps: true},
);

// The same user cannot use the same key for two separate saves.
assetSaveRequestSchema.index({userId: 1, key: 1}, {unique: true});

export const AssetSaveRequest = model(
  'AssetSaveRequest',
  assetSaveRequestSchema,
);