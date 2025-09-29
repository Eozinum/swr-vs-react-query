'use client';

import useSWRInfinite from 'swr/infinite';
import { toURL, fetchJson } from '@/utils';

type Pokemon = { name: string; url: string };

type Response = {
  count: number;
  next: string | null;
  previous?: string | null;
  prev?: string | null;
  results: Pokemon[];
};

const LIMIT = 30;
const BASE = 'https://pokeapi.co/api/v2/pokemon';

const getKey = (pageIndex: number, previousPageData: Response | null) => {
  if (pageIndex === 0) {
    return toURL(BASE, { limit: LIMIT, offset: 0 }).toString();
  }
  if (!previousPageData) return null;
  if (!previousPageData.next) return null;
  return previousPageData.next;
};

const fetcher = (key: string) => fetchJson<Response>(key);

const InfiniteSWRList = () => {
  const { data, error, isLoading, isValidating, size, setSize } =
    useSWRInfinite<Response>(getKey, fetcher, {
      revalidateFirstPage: false,
    });

  const pages = data ?? [];
  const items = pages.flatMap((p) => p.results) ?? [];
  const last = pages[pages.length - 1];
  const hasNextPage = !!last?.next;

  return (
    <div className='flex flex-col gap-3 px-4 items-center'>
      {isLoading && <p>Loading...</p>}
      {error && <p className='text-red-500'>{(error as Error)?.message}</p>}

      {items.length > 0 && (
        <div className='flex flex-col gap-1'>
          {items.map((item) => (
            <p className='capitalize' key={item.name}>
              {item.name}
            </p>
          ))}
        </div>
      )}

      <div className='flex items-center gap-2'>
        <button
          className='rounded bg-gray-200 px-3 py-1 disabled:opacity-50'
          onClick={() => setSize(size + 1)}
          disabled={!hasNextPage || isValidating}
        >
          {isValidating ? 'Loading more...' : 'Load more'}
        </button>
      </div>
    </div>
  );
};

export default InfiniteSWRList;
