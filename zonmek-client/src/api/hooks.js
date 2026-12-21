import useSWR from 'swr';
import { fetcher } from './client';

const opts = { revalidateOnFocus: false, dedupingInterval: 30000 };

export const useSite = () => useSWR('/site', fetcher, opts);
export const useSlides = () => useSWR('/slides', fetcher, opts);
export const useProducts = (params = {}) => {
  const q = new URLSearchParams(Object.entries(params).filter(([, v]) => v)).toString();
  return useSWR(`/products${q ? `?${q}` : ''}`, fetcher, opts);
};
export const useProduct = (slug) => useSWR(slug ? `/products/${slug}` : null, fetcher, opts);
