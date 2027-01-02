import { Schema, model } from "mongoose";

const assetSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    type: {
      type: String,
      required: true,
      enum: [
        "Bank account",
        "Mutual fund",
        "Stocks",
        "Fixed deposit",
        "Real estate",
        "Other",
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
    investedAmountPaise: {
      type: Schema.Types.BigInt,
      validate: {
        validator: (value: bigint | undefined) =>
          value === undefined || (value >= 0n && value <= 9223372036854775807n),
        message: "Invested amount is outside the supported range",
      },
    },
    currency: {
      type: String,
      default: "INR",
    },
  },
  {
    timestamps: true,
  },
);

assetSchema.index({ userId: 1, createdAt: -1, _id: -1 });

export const Asset = model("Asset", assetSchema);
