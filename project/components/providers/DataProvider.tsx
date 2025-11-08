'use client';

import React, {
  createContext,
  useContext,
  useState,
  useMemo,
  useCallback,
  memo,
} from 'react';
import { DataPoint, FilterConfig, AggregationPeriod } from '@/lib/types';
import { useDataStream } from '@/hooks/useDataStream';
import { usePerformanceMonitor } from '@/hooks/usePerformanceMonitor';

interface DataContextValue {
  data: DataPoint[];
  filteredData: DataPoint[];
  filter: FilterConfig;
  isStreaming: boolean;
  aggregation: AggregationPeriod;
  metrics: ReturnType<typeof usePerformanceMonitor>['metrics'];
  setFilter: (filter: FilterConfig) => void;
  setIsStreaming: (streaming: boolean) => void;
  setAggregation: (period: AggregationPeriod) => void;
  addDataPoints: (points: DataPoint[]) => void;
  clearData: () => void;
  setTimeRange: (minutes: number) => void;
}

const DataContext = createContext<DataContextValue | null>(null);

export function useData() {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within DataProvider');
  }
  return context;
}

interface DataProviderProps {
  children: React.ReactNode;
  initialData: DataPoint[];
}

export const DataProvider = memo(function DataProvider({
  children,
  initialData,
}: DataProviderProps) {
  const [filter, setFilter] = useState<FilterConfig>({});
  const [isStreaming, setIsStreaming] = useState(false);
  const [aggregation, setAggregation] = useState<AggregationPeriod>('none');
  const [timeRangeMinutes, setTimeRangeMinutes] = useState(-1);

  const { data, addDataPoints, clearData } = useDataStream(
    initialData,
    isStreaming,
    10000
  );

  const filteredData = useMemo(() => {
    let result = data;

    if (timeRangeMinutes > 0) {
      const cutoffTime = Date.now() - timeRangeMinutes * 60 * 1000;
      result = result.filter((d) => d.timestamp >= cutoffTime);
    }

    if (filter.category) {
      result = result.filter((d) => d.category === filter.category);
    }

    if (filter.minValue !== undefined) {
      result = result.filter((d) => d.value >= filter.minValue!);
    }

    if (filter.maxValue !== undefined) {
      result = result.filter((d) => d.value <= filter.maxValue!);
    }

    if (filter.startTime !== undefined) {
      result = result.filter((d) => d.timestamp >= filter.startTime!);
    }

    if (filter.endTime !== undefined) {
      result = result.filter((d) => d.timestamp <= filter.endTime!);
    }

    return result;
  }, [data, filter, timeRangeMinutes]);

  const { metrics } = usePerformanceMonitor(filteredData.length);

  const setTimeRange = useCallback((minutes: number) => {
    setTimeRangeMinutes(minutes);
  }, []);

  const value = useMemo<DataContextValue>(
    () => ({
      data,
      filteredData,
      filter,
      isStreaming,
      aggregation,
      metrics,
      setFilter,
      setIsStreaming,
      setAggregation,
      addDataPoints,
      clearData,
      setTimeRange,
    }),
    [
      data,
      filteredData,
      filter,
      isStreaming,
      aggregation,
      metrics,
      addDataPoints,
      clearData,
      setTimeRange,
    ]
  );

  return <DataContext.Provider value={value}>{children}</DataContext.Provider>;
});
