import type { Metadata } from 'next';
import ClientOnly from '@/components/client-only';
import PokemonsRCList from '@/features/react-query';
import PokemonsListSWR from '@/features/swr';

export const metadata: Metadata = {
  title: 'React Query',
  description: 'React Query page',
};

const NotInfinitePage = () => {
  return (
    <ClientOnly>
      <h1 className='text-center font-bold'>
        This page renders lists without infinite
      </h1>
      <div className='flex justify-between'>
        <div className='flex flex-col gap-2 items-center'>
          <h2>RC</h2>
          <PokemonsRCList />
        </div>
        <div className='flex flex-col gap-2 items-center'>
          <h2>SWR</h2>
          <PokemonsListSWR />
        </div>
      </div>
    </ClientOnly>
  );
};

export default NotInfinitePage;
