import { NextRequest, NextResponse } from 'next/server';
import { generateInitialDataset, generateBatchDataPoints } from '@/lib/dataGenerator';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const count = parseInt(searchParams.get('count') || '10000', 10);
  const lastTimestamp = parseInt(
    searchParams.get('lastTimestamp') || Date.now().toString(),
    10
  );
  const batch = parseInt(searchParams.get('batch') || '0', 10);

  try {
    let data;

    if (batch > 0) {
      data = generateBatchDataPoints(lastTimestamp, batch);
    } else {
      data = generateInitialDataset(count);
    }

    return NextResponse.json({ data, count: data.length });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to generate data' },
      { status: 500 }
    );
  }
}
