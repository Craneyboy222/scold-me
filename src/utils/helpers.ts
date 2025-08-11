export const fetcher = (url: string) => fetch(url).then((res) => res.json());

export const formatDate = (date: string) => {
  const options: Intl.DateTimeFormatOptions = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(date).toLocaleDateString(undefined, options);
};

// Add more helper functions as needed
