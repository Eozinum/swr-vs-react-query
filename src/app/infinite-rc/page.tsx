import type { Metadata } from 'next';
import ClientOnly from '@/components/client-only';
import InfiniteRCList from '@/features/react-query/infinite';

export const metadata: Metadata = {
  title: 'React Query',
  description: 'React Query page',
};

const InfiniteRCPage = () => {
  return (
    <ClientOnly>
      <div className='mb-4'>
        <h1 className='text-center font-bold'>RC infinite list</h1>
        <InfiniteRCList />
      </div>
    </ClientOnly>
  );
};

export default InfiniteRCPage;
