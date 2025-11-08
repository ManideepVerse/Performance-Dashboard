import { DataPoint } from './types';

const CATEGORIES = ['A', 'B', 'C', 'D', 'E'];

export function generateInitialDataset(count: number = 10000): DataPoint[] {
  const data: DataPoint[] = [];
  const now = Date.now();
  const interval = 1000;

  for (let i = 0; i < count; i++) {
    data.push({
      id: `dp-${i}`,
      timestamp: now - (count - i) * interval,
      value: Math.sin(i / 100) * 50 + Math.random() * 20 + 50,
      category: CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)],
    });
  }

  return data;
}

export function generateDataPoint(lastTimestamp: number): DataPoint {
  const timestamp = lastTimestamp + 100;

  return {
    id: `dp-${timestamp}`,
    timestamp,
    value: Math.sin(timestamp / 10000) * 50 + Math.random() * 20 + 50,
    category: CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)],
  };
}

export function generateBatchDataPoints(
  lastTimestamp: number,
  count: number
): DataPoint[] {
  const data: DataPoint[] = [];
  let currentTimestamp = lastTimestamp;

  for (let i = 0; i < count; i++) {
    currentTimestamp += 100;
    data.push(generateDataPoint(currentTimestamp - 100));
  }

  return data;
}
