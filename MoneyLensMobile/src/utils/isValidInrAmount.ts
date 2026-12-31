// Maximum signed 64-bit integer in paise, expressed in rupees.
const MAX_INR = '92233720368547758.07';

export function getInrAmountError(value: string): string | undefined {
  if (!value) return 'Enter the current value.';
  if (!/^\d+(\.\d{1,2})?$/.test(value)) {
    return 'Enter an amount using digits and up to 2 decimal places.';
  }
  // Compare fixed-width strings to avoid rounding large amounts.
  const [whole, fraction = ''] = value.split('.');
  const width = MAX_INR.indexOf('.');
  const rupees = whole.replace(/^0+/, '').padStart(width, '0');
  const normalized = rupees + '.' + fraction.padEnd(2, '0');
  if (rupees.length > width || normalized > MAX_INR) {
    return `Enter ₹${MAX_INR} or less.`;
  }
  return undefined;
}

export function isValidInrAmount(value: string): boolean {
  return getInrAmountError(value) === undefined;
}
