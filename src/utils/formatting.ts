export const formatString = (str: string, ...args: any[]) => {
  return str.replace(/{(\d+)}/g, (match, number) => 
    typeof args[number] != 'undefined' ? args[number] : match
  );
};

export const truncateString = (str: string, length: number) => {
  return str.length > length ? str.substring(0, length - 3) + '...' : str;
};