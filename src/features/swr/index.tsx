'use client';

import { fetchJson } from '@/utils';
import useSWR from 'swr';

type Response = {
  count: number;
  next: string | null;
  prev: string | null;
  results: { name: string; url: string }[];
};

const LIMIT = 1000;

const getPokemons = (limit = LIMIT, offset = 0) => {
  return fetchJson<Response>(
    `https://pokeapi.co/api/v2/pokemon?limit=${limit}&offset=${offset}`,
  );
};

const PokemonsListSWR = () => {
  const { data, isLoading } = useSWR<Response>('/api/data', () =>
    getPokemons(LIMIT, 0),
  );
  const { results } = data ?? {};

  return (
    <div className='flex flex-col gap-2 px-4'>
      {isLoading && <p>Loading...</p>}
      {results?.length && results?.length > 0 && (
        <div className='flex flex-col gap-1'>
          {results.map((item) => (
            <p className='capitalize' key={item.name}>
              {item.name}
            </p>
          ))}
        </div>
      )}
    </div>
  );
};

export default PokemonsListSWR;
