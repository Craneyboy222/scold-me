import { useState, useEffect, useCallback } from 'react';
import axios, { AxiosRequestConfig } from 'axios';

interface ApiHook<T> {
  data: T | null;
  error: string | null;
  loading: boolean;
  fetchData: (config: AxiosRequestConfig) => Promise<void>;
}

export const useApi = <T>(initialUrl: string, initialConfig?: AxiosRequestConfig): ApiHook<T> => {
  const [data, setData] = useState<T | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async (config: AxiosRequestConfig) => {
    setLoading(true);
    try {
      const response = await axios({ url: initialUrl, ...config });
      setData(response.data);
    } catch (err) {
      setError('An error occurred while fetching data.');
    } finally {
      setLoading(false);
    }
  }, [initialUrl]);

  useEffect(() => {
    fetchData(initialConfig || {});
  }, [initialConfig, fetchData]);

  return { data, error, loading, fetchData };
};