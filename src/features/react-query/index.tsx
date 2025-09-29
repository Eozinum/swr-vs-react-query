'use client';

import { useQuery } from '@tanstack/react-query';
import { toURL, fetchJson } from '@/utils';

type Response = {
  count: number;
  next: string | null;
  prev: string | null;
  results: { name: string; url: string }[];
};

const LIMIT = 999;

const PokemonsRCList = () => {
  const getPokemons = (limit = LIMIT, offset = 0) => {
    const url = toURL('https://pokeapi.co/api/v2/pokemon', { limit, offset });
    return fetchJson<Response>(url);
  };

  const { data, isLoading } = useQuery<Response>({
    queryKey: ['pokemons'],
    queryFn: () => getPokemons(LIMIT, 0),
  });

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

export default PokemonsRCList;
