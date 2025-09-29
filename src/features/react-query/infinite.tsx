'use client';

import { useInfiniteQuery } from '@tanstack/react-query';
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

const InfiniteRCList = () => {
  const getPage = (pageParam: string | number) => {
    if (typeof pageParam === 'string') {
      return fetchJson<Response>(pageParam);
    }
    const url = toURL('https://pokeapi.co/api/v2/pokemon', {
      limit: LIMIT,
      offset: pageParam,
    });
    return fetchJson<Response>(url);
  };

  const {
    data,
    isLoading,
    isError,
    error,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
  } = useInfiniteQuery<Response>({
    queryKey: ['pokemons-infinite', LIMIT],
    queryFn: ({ pageParam = 0 }) => getPage(pageParam as number),
    initialPageParam: 0,
    getNextPageParam: (lastPage) => lastPage.next ?? undefined,
    getPreviousPageParam: (firstPage) =>
      firstPage.prev ?? firstPage.previous ?? undefined,
  });

  const items = data?.pages.flatMap((p) => p.results) ?? [];

  return (
    <div className='flex flex-col gap-3 px-4 items-center'>
      {isLoading && <p>Loading...</p>}
      {isError && <p className='text-red-500'>{error?.message}</p>}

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
          onClick={() => fetchNextPage()}
          disabled={!hasNextPage || isFetchingNextPage}
        >
          {isFetchingNextPage ? 'Loading more...' : 'Load more'}
        </button>
      </div>
    </div>
  );
};

export default InfiniteRCList;
