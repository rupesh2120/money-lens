import {createAssetRequest} from '../features/wealth/createAssetRequest';

test('prepares an investment request', () => {
  const request = createAssetRequest({
    assetType: 'Mutual fund',
    name: '  Example fund  ',
    institution: '  Example institution  ',
    currentValue: '125.50',
    investedAmount: '100.00',
    valuationDate: '2026-01-01',
  });

  expect(request).toEqual({
    type: 'mutual_fund',
    name: 'Example fund',
    institution: 'Example institution',
    currentValue: {amount: '125.50', currency: 'INR'},
    investedAmount: {amount: '100.00', currency: 'INR'},
    valuationDate: '2026-01-01',
  });
});

test('does not include an invested amount for a bank account', () => {
  const request = createAssetRequest({
    assetType: 'Bank account',
    name: 'Example account',
    institution: '',
    currentValue: '500',
    investedAmount: '100',
    valuationDate: '2026-01-01',
  });

  expect(request.type).toBe('bank_account');
  expect(request.investedAmount).toBeUndefined();
  expect(request.institution).toBeUndefined();
});