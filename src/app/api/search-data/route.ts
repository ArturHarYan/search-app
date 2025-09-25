import { mockSearchResults } from '@/mock-data/mockData';
import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const query = searchParams.get('search');

  if (!query) return Response.json(mockSearchResults);

  const filteredData = mockSearchResults.filter((mockData) =>
    mockData.title.toLowerCase().includes(query.toLowerCase())
  );

  return Response.json(filteredData);
}
