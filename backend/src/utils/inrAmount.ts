const MAX_PAISE = 9223372036854775807n;

export function inrToPaise(value: string): bigint {
  if (!/^\d+(\.\d{1,2})?$/.test(value)) {
    throw new Error('Enter digits and up to two decimal places');
  }

  const [rupees, fraction = ''] = value.split('.');
  const paise = BigInt(rupees) * 100n + BigInt(fraction.padEnd(2, '0'));

  if (paise > MAX_PAISE) {
    throw new Error('Amount is too large');
  }

  return paise;
}