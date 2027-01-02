import {Asset} from '../models/asset';

export type AssetListItem = {
  id: string;
  name: string;
  type: string;
};

export type AssetListResult = {
  items: AssetListItem[];
  hasMore: boolean;
};

export async function listUserAssets(
  userId: string,
): Promise<AssetListResult> {
  const assets = await Asset.find({userId})
    .sort({createdAt: -1, _id: -1})
    .limit(51)
    .select('_id name type')
    .lean();

  return {
    items: assets.slice(0, 50).map(asset => ({
      id: asset._id.toString(),
      name: asset.name,
      type: asset.type,
    })),
    hasMore: assets.length > 50,
  };
}