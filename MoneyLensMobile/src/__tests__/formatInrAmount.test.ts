import {formatInrAmount} from '../utils/formatInrAmount';

test('formats rupees using Indian grouping', () => {
  expect(formatInrAmount('125.50')).toBe('₹125.50');
  expect(formatInrAmount('1234567.89')).toBe('₹12,34,567.89');
  expect(formatInrAmount('0.05')).toBe('₹0.05');
});

test('keeps large amounts as text', () => {
  expect(formatInrAmount('92233720368547758.07')).toBe(
    '₹92,23,37,20,36,85,47,758.07',
  );
});

test('handles an invalid amount', () => {
  expect(formatInrAmount('not-an-amount')).toBe('Value unavailable');
});