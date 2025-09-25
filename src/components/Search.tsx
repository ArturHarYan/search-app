'use client';

import { useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useState } from 'react';

import { useDebounce } from '@/hooks';
import { SearchResult } from '@/mock-data/mockData';
import { SearchItem } from './SearchItem';

export const Search = () => {
  const [data, setData] = useState<SearchResult[] | undefined>(undefined);
  const [isLoading, setIsLoading] = useState<boolean>(true);

  const router = useRouter();
  const searchParams = useSearchParams();

  const [searchVal, setSearchVal] = useState(
    () => searchParams.get('search') || ''
  );
  const debouncedSearch = useDebounce(searchVal);

  const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val.trim() || val === '') setSearchVal(val.trim());
  };

  useEffect(() => {
    const params = new URLSearchParams(searchParams);

    if (debouncedSearch) {
      params.set('search', debouncedSearch);
    } else {
      params.delete('search');
    }

    router.push(`?${params}`);
    async function fetchData() {
      // I could use Abort Controller but instead of it
      // I disabled input
      try {
        setIsLoading(true);
        const response = await fetch(`/api/search-data?${params.toString()}`);
        const data = await response.json();
        setData(data);
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoading(false);
      }
    }

    fetchData();
  }, [debouncedSearch, router, searchParams]);

  return (
    <div className='flex flex-col gap-y-4 w-full max-w-3xl'>
      <form className='flex flex-col gap-y-3 p-3'>
        <input
          type='text'
          placeholder='Search By Title'
          className='disabled:opacity-50 p-2 border rounded-md focus:outline-none w-full disabled:cursor-not-allowed'
          value={searchVal}
          onChange={handleSearch}
          disabled={isLoading}
        />
      </form>
      {isLoading ? (
        <p className='mx-auto'>Loading...</p>
      ) : data && !!data.length ? (
        <div className='gap-6 grid grid-cols-[repeat(auto-fit,minmax(240px,1fr))] w-full'>
          {data.map((mockItem) => (
            <SearchItem
              key={mockItem.id}
              title={mockItem.title}
              description={mockItem.description}
              id={mockItem.id}
            />
          ))}
        </div>
      ) : (
        <p className='mx-auto'>No results found</p>
      )}
    </div>
  );
};
