import { Schema, model } from "mongoose";
import { isValidValuationDate } from "../utils/valuationDate";

const valuationSchema = new Schema(
  {
    userId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    assetId: {
      type: Schema.Types.ObjectId,
      ref: "Asset",
      required: true,
    },
    valuePaise: {
      type: Schema.Types.BigInt,
      required: true,
      validate: {
        validator: (value: bigint) =>
          value >= 0n && value <= 9223372036854775807n,
        message: "Value must be within the supported paise range",
      },
    },
    currency: {
      type: String,
      default: "INR",
      enum: ["INR"],
    },
    valuationDate: {
      type: String,
      required: true,
      validate: {
        validator: (value: string) => isValidValuationDate(value),
        message: "Enter today or an earlier real date in YYYY-MM-DD format",
      },
    },
    source: {
      type: String,
      default: "manual",
      enum: ["manual"],
    },
  },
  {
    timestamps: true,
  },
);

export const Valuation = model("Valuation", valuationSchema);
