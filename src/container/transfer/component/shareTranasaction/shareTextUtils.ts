export const maskIbanForSharing = (iban?: string | null): string => {
  const normalizedIban = iban?.replace(/\s/g, '');
  if (!normalizedIban) {
    return '';
  }

  if (normalizedIban.length <= 8) {
    return '*'.repeat(normalizedIban.length);
  }

  return `${normalizedIban.slice(0, 4)} *** ${normalizedIban.slice(-4)}`;
};
