export type AssetItem = {
  id: string;
  name: string;
  type: string;
  valuation?: {
    amount: string;
    date: string;
  } | null;
};

export type AssetList = {
  items: AssetItem[];
  hasMore: boolean;
};