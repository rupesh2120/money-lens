import {inrToPaise} from '../utils/inrAmount';
import {isValidValuationDate} from '../utils/valuationDate';

const assetTypes = {
  bank_account: 'Bank account',
  mutual_fund: 'Mutual fund',
  stocks: 'Stocks',
  fixed_deposit: 'Fixed deposit',
  real_estate: 'Real estate',
  other: 'Other',
} as const;

type AssetCode = keyof typeof assetTypes;

export type ValidatedAssetInput = {
  type: (typeof assetTypes)[AssetCode];
  name: string;
  institution?: string;
  currentValuePaise: bigint;
  investedAmountPaise?: bigint;
  valuationDate: string;
};

function readMoney(value: unknown): bigint {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new Error('Invalid amount');
  }

  const money = value as Record<string, unknown>;

  if (
    Object.keys(money).some(key => key !== 'amount' && key !== 'currency') ||
    typeof money.amount !== 'string' ||
    money.amount.length > 32 ||
    money.currency !== 'INR'
  ) {
    throw new Error('Invalid amount');
  }

  return inrToPaise(money.amount);
}

export function validateCreateAsset(
  value: unknown,
  now = new Date(),
): ValidatedAssetInput {
  if (typeof value !== 'object' || value === null || Array.isArray(value)) {
    throw new Error('Invalid asset');
  }

  const input = value as Record<string, unknown>;
  const allowedFields = [
    'type',
    'name',
    'institution',
    'currentValue',
    'investedAmount',
    'valuationDate',
  ];

  if (Object.keys(input).some(key => !allowedFields.includes(key))) {
    throw new Error('Unsupported asset field');
  }

  if (
    typeof input.type !== 'string' ||
    !Object.hasOwn(assetTypes, input.type)
  ) {
    throw new Error('Invalid asset type');
  }

  const typeCode = input.type as AssetCode;

  if (
    typeof input.name !== 'string' ||
    input.name.trim().length === 0 ||
    input.name.trim().length > 100
  ) {
    throw new Error('Invalid asset name');
  }

  if (
    input.institution !== undefined &&
    typeof input.institution !== 'string'
  ) {
    throw new Error('Invalid institution');
  }

  const institution =
    typeof input.institution === 'string'
      ? input.institution.trim()
      : undefined;

  if (institution && institution.length > 100) {
    throw new Error('Invalid institution');
  }

  if (
    typeof input.valuationDate !== 'string' ||
    !isValidValuationDate(input.valuationDate, now)
  ) {
    throw new Error('Invalid value date');
  }

  if (typeCode === 'bank_account' && input.investedAmount !== undefined) {
    throw new Error('Bank accounts do not use an invested amount');
  }

  const investedAmountPaise =
    input.investedAmount === undefined
      ? undefined
      : readMoney(input.investedAmount);

  return {
    type: assetTypes[typeCode],
    name: input.name.trim(),
    ...(institution ? {institution} : {}),
    currentValuePaise: readMoney(input.currentValue),
    ...(investedAmountPaise !== undefined ? {investedAmountPaise} : {}),
    valuationDate: input.valuationDate,
  };
}