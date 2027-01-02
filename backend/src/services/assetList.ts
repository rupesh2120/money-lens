import {Asset} from '../models/asset';
import {Valuation} from '../models/valuation';
import {paiseToInr} from '../utils/inrAmount';

export type AssetListItem = {
  id: string;
  name: string;
  type: string;
  valuation?: {
    amount: string;
    date: string;
  } | null;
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

  const visibleAssets = assets.slice(0, 50);

  const items = await Promise.all(
    visibleAssets.map(async asset => {
      const valuation = await Valuation.findOne({
        userId,
        assetId: asset._id,
      })
        .sort({
          valuationDate: -1,
          createdAt: -1,
          _id: -1,
        })
        .select('valuePaise valuationDate')
        .setOptions({useBigInt64: true})
        .lean();

      return {
        id: asset._id.toString(),
        name: asset.name,
        type: asset.type,
        valuation: valuation
          ? {
              amount: paiseToInr(valuation.valuePaise),
              date: valuation.valuationDate,
            }
          : null,
      };
    }),
  );

  return {
    items,
    hasMore: assets.length > 50,
  };
}