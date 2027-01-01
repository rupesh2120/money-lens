import {Schema, model} from 'mongoose';

const assetSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    type: {
      type: String,
      required: true,
      enum: [
        'Bank account',
        'Mutual fund',
        'Stocks',
        'Fixed deposit',
        'Real estate',
        'Other',
      ],
    },
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    institution: {
      type: String,
      trim: true,
      maxlength: 100,
    },
    currency: {
      type: String,
      default: 'INR',
    },
  },
  {
    timestamps: true,
  },
);

export const Asset = model('Asset', assetSchema);