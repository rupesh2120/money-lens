import {Schema, model} from 'mongoose';

const userSchema = new Schema(
  {
    authProviderId: {
      type: String,
      required: true,
      trim: true,
      unique: true,
    },
    name: {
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

export const User = model('User', userSchema);