import type { Metadata } from 'next';
import ClientOnly from '@/components/client-only';
import PokemonsListSWR from '@/features/swr';

export const metadata: Metadata = {
  title: 'SWR',
  description: 'SWR page',
};

const SwrPage = () => {
  return (
    <ClientOnly>
      <div className='flex flex-col items-center'>
        <h1 className='font-bold'>This is an SWR page</h1>
        <PokemonsListSWR />
      </div>
    </ClientOnly>
  );
};

export default SwrPage;
