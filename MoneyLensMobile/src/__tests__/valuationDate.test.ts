import { isValidValuationDate } from '../utils/isValidValuationDate';

test('accepts a valid value date', () => {
  expect(isValidValuationDate('2024-02-29')).toBe(true);
});

test('rejects an invalid calendar date', () => {
  expect(isValidValuationDate('2025-02-29')).toBe(false);
});

test('rejects a date in the wrong format', () => {
  expect(isValidValuationDate('31-12-2026')).toBe(false);
});
const today = new Date(2026, 0, 1, 0, 5);
test.each([
  '2024-04-31',
  '1900-02-29',
  '2025-13-01',
  '2025-01-00',
  '2026-01-02',
])('rejects %s', value => {
  expect(isValidValuationDate(value, today)).toBe(false);
});
test.each(['2000-02-29', '2025-12-31', '2026-01-01'])('accepts %s', value => {
  expect(isValidValuationDate(value, today)).toBe(true);
});
