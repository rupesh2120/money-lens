import { useState } from 'react';
import type { AssetType } from '../../constants/assetTypes';
import { getInrAmountError } from '../../utils/isValidInrAmount';
import { isValidValuationDate } from '../../utils/isValidValuationDate';

export function useAssetForm() {
  const [assetType, setAssetType] = useState<AssetType | null>(null);
  const [assetName, setAssetName] = useState('');
  const [investedAmount, setInvestedAmount] = useState('');
  const [currentValue, setCurrentValue] = useState('');
  const [institution, setInstitution] = useState('');
  const [valuationDate, setValuationDate] = useState('');

  const [dateTouched, setDateTouched] = useState(false);
  const [nameTouched, setNameTouched] = useState(false);
  const [currentValueTouched, setCurrentValueTouched] = useState(false);
  const [investedAmountTouched, setInvestedAmountTouched] = useState(false);

  const dateError = !dateTouched
    ? undefined
    : valuationDate.trim() === ''
    ? 'Enter the value date.'
    : !isValidValuationDate(valuationDate)
    ? 'Enter today or an earlier date in YYYY-MM-DD format.'
    : undefined;

  const nameError =
    nameTouched && assetName.trim() === '' ? 'Enter an asset name.' : undefined;

  function selectType(type: AssetType) {
    setAssetType(type);
    if (type === 'Bank account') {
      setInvestedAmount('');
      setInvestedAmountTouched(false);
    }
  }

  return {
    assetType,
    selectType,
    institution,
    setInstitution,
    name: {
      value: assetName,
      onChangeText: setAssetName,
      onBlur: () => setNameTouched(true),
      errorText: nameError,
    },
    date: {
      value: valuationDate,
      onChangeText: setValuationDate,
      onBlur: () => setDateTouched(true),
      errorText: dateError,
    },
    current: {
      value: currentValue,
      onChangeText: setCurrentValue,
      onBlur: () => setCurrentValueTouched(true),
      errorText: currentValueTouched
        ? getInrAmountError(currentValue)
        : undefined,
    },
    invested: {
      value: investedAmount,
      onChangeText: setInvestedAmount,
      onBlur: () => setInvestedAmountTouched(true),
      errorText:
        investedAmountTouched && investedAmount !== ''
          ? getInrAmountError(investedAmount)
          : undefined,
    },
  };
}
