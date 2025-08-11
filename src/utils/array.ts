export const uniqueArray = (arr: any[]) => {
  return [...new Set(arr)];
};

export const flattenArray = (arr: any[]) => {
  return arr.reduce((flat, toFlatten) => flat.concat(Array.isArray(toFlatten) ? flattenArray(toFlatten) : toFlatten), []);
};