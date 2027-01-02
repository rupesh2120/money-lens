export type AssetItem = {
  id: string;
  name: string;
  type: string;
};

export type AssetList = {
  items: AssetItem[];
  hasMore: boolean;
};