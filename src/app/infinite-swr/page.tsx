import type { Metadata } from 'next';
import ClientOnly from '@/components/client-only';
import InfiniteSWRList from '@/features/swr/infinite';

export const metadata: Metadata = {
  title: 'React Query',
  description: 'React Query page',
};

const InfiniteSWRPage = () => {
  return (
    <ClientOnly>
      <div className='mb-4'>
        <h1 className='text-center font-bold'>SWR infinite list</h1>
        <InfiniteSWRList />
      </div>
    </ClientOnly>
  );
};

export default InfiniteSWRPage;
