import { isValidInrAmount } from '../utils/isValidInrAmount';

test.each(['0', '25000', '25000.50'])('accepts a valid amount: %s', amount => {
  expect(isValidInrAmount(amount)).toBe(true);
});

test.each(['', '-10', '25.123', '1,000', '₹500'])(
  'rejects an invalid amount: %s',
  amount => {
    expect(isValidInrAmount(amount)).toBe(false);
  },
);
test.each(['25.5', '92233720368547758.07', '000025'])('accepts %s', value => {
  expect(isValidInrAmount(value)).toBe(true);
});
test.each([
  '25.',
  ' 25000 ',
  '1e5',
  '92233720368547758.08',
  '100000000000000000',
])('rejects %s', value => {
  expect(isValidInrAmount(value)).toBe(false);
});
