import { FC } from 'react';

import { SearchResult } from '@/mock-data/mockData';

export const SearchItem: FC<SearchResult> = ({ description, title }) => {
  return (
    <div className='flex flex-col border gap-y-2 p-3 rounded-xl'>
      <h4>{title}</h4>
      <p>{description}</p>
    </div>
  );
};
