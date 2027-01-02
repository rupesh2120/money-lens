export function formatInrAmount(amount: string): string {
  if (!/^\d+\.\d{2}$/.test(amount)) {
    return 'Value unavailable';
  }

  const [rupees, paise] = amount.split('.');

  // Indian grouping: 1234567 becomes 12,34,567.
  const lastThree = rupees.slice(-3);
  const remaining = rupees.slice(0, -3);
  const groupedRemaining = remaining.replace(
    /\B(?=(\d{2})+(?!\d))/g,
    ',',
  );

  const formattedRupees = remaining
    ? `${groupedRemaining},${lastThree}`
    : lastThree;

  return `₹${formattedRupees}.${paise}`;
}