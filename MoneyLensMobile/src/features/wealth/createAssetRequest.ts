import type {AssetType} from '../../constants/assetTypes';

const assetTypeCodes: Record<AssetType, string> = {
  'Bank account': 'bank_account',
  'Mutual fund': 'mutual_fund',
  Stocks: 'stocks',
  'Fixed deposit': 'fixed_deposit',
  'Real estate': 'real_estate',
  Other: 'other',
};

type AssetFormValues = {
  assetType: AssetType;
  name: string;
  institution: string;
  currentValue: string;
  investedAmount: string;
  valuationDate: string;
};

type MoneyInput = {
  amount: string;
  currency: 'INR';
};

export type CreateAssetRequest = {
  type: string;
  name: string;
  institution?: string;
  currentValue: MoneyInput;
  investedAmount?: MoneyInput;
  valuationDate: string;
};

export function createAssetRequest(
  values: AssetFormValues,
): CreateAssetRequest {
  const institution = values.institution.trim();

  return {
    type: assetTypeCodes[values.assetType],
    name: values.name.trim(),
    ...(institution ? {institution} : {}),
    currentValue: {
      amount: values.currentValue,
      currency: 'INR',
    },
    ...(values.assetType !== 'Bank account' && values.investedAmount
      ? {
          investedAmount: {
            amount: values.investedAmount,
            currency: 'INR' as const,
          },
        }
      : {}),
    valuationDate: values.valuationDate,
  };
}