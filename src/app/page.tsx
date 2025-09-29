import Link from 'next/link';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Home',
  description: 'Home page',
};

export default function Home() {
  return (
    <div className='font-sans grid grid-rows-[20px_1fr_20px] items-center justify-items-center min-h-screen p-8 pb-20 gap-16 sm:p-20'>
      <main className='flex flex-col gap-[32px] row-start-2 items-center sm:items-start'>
        <Link href='/swr'>Go to Swr page</Link>
        <Link href='/react-query'>Go to React Query page</Link>
        <Link href='/not-infinite'>Go to usual lists</Link>
        <Link href='/infinite-rc'>Go to infinite RC list</Link>
        <Link href='/infinite-swr'>Go to infinite SWR list</Link>
      </main>
    </div>
  );
}
