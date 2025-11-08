'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import { DataPoint } from '@/lib/types';
import { generateDataPoint } from '@/lib/dataGenerator';

export function useDataStream(
  initialData: DataPoint[],
  isStreaming: boolean,
  maxDataPoints: number = 10000
) {
  const [data, setData] = useState<DataPoint[]>(initialData);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);
  const lastTimestampRef = useRef<number>(
    initialData.length > 0 ? initialData[initialData.length - 1].timestamp : Date.now()
  );

  useEffect(() => {
    if (isStreaming) {
      intervalRef.current = setInterval(() => {
        const newPoint = generateDataPoint(lastTimestampRef.current);
        lastTimestampRef.current = newPoint.timestamp;

        setData((prevData) => {
          const newData = [...prevData, newPoint];
          if (newData.length > maxDataPoints) {
            return newData.slice(newData.length - maxDataPoints);
          }
          return newData;
        });
      }, 100);
    } else {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    }

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
    };
  }, [isStreaming, maxDataPoints]);

  const addDataPoints = useCallback((points: DataPoint[]) => {
    setData((prevData) => {
      const newData = [...prevData, ...points];
      if (newData.length > maxDataPoints) {
        return newData.slice(newData.length - maxDataPoints);
      }
      return newData;
    });

    if (points.length > 0) {
      lastTimestampRef.current = points[points.length - 1].timestamp;
    }
  }, [maxDataPoints]);

  const clearData = useCallback(() => {
    setData([]);
    lastTimestampRef.current = Date.now();
  }, []);

  return {
    data,
    addDataPoints,
    clearData,
  };
}
