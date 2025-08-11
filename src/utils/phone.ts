/* Phone utilities */

export const formatPhoneNumber = (phone: string): string => {
  const cleaned = ('' + phone).replace(/\D/g, '');
  const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
  return (match) ? `(${match[1]}) ${match[2]}-${match[3]}` : null;
};

export const isValidPhoneNumber = (phone: string): boolean => {
  const cleaned = ('' + phone).replace(/\D/g, '');
  return cleaned.length === 10;
};