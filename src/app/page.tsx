import { Suspense } from 'react';

import { Search } from '@/components';

export default function Home() {
  return (
    <div className='flex flex-col items-center h-screen p-4 gap-y-10'>
      <h1 className='text-4xl font-bold'>Search App</h1>
      <Suspense>
        <Search />
      </Suspense>
    </div>
  );
}
