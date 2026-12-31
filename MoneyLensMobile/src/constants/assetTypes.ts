export const ASSET_TYPES = [
  'Bank account',
  'Mutual fund',
  'Stocks',
  'Fixed deposit',
  'Real estate',
  'Other',
] as const;

export type AssetType = (typeof ASSET_TYPES)[number];