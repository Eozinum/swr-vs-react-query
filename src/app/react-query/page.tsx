import type { Metadata } from 'next';
import ClientOnly from '@/components/client-only';
import PokemonsList from '@/features/react-query';

export const metadata: Metadata = {
  title: 'React Query',
  description: 'React Query page',
};

const ReactQueryPage = () => {
  return (
    <ClientOnly>
      <div className='flex flex-col items-center'>
        <h1 className='font-bold'>This is an React Query page</h1>
        <PokemonsList />
      </div>
    </ClientOnly>
  );
};

export default ReactQueryPage;
