/* Address utilities */

export const formatAddress = (address: any): string => {
  return `${address.street}, ${address.city}, ${address.state} ${address.zip}`;
};

export const validateZipCode = (zip: string): boolean => {
  return /^(\d{5})(?:[-\s](\d{4}))?$/.test(zip);
};