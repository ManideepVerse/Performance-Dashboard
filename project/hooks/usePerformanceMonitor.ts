'use client';

import { useState, useEffect, useRef } from 'react';
import { PerformanceMetrics } from '@/lib/types';
import { PerformanceMonitor } from '@/lib/performanceUtils';

export function usePerformanceMonitor(dataPointCount: number) {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fps: 60,
    memoryUsage: 0,
    renderTime: 0,
    dataProcessingTime: 0,
    dataPoints: dataPointCount,
  });

  const monitorRef = useRef<PerformanceMonitor | null>(null);

  useEffect(() => {
    if (typeof window === 'undefined') return;

    monitorRef.current = new PerformanceMonitor();

    const updateInterval = setInterval(() => {
      if (monitorRef.current) {
        setMetrics(monitorRef.current.getMetrics(dataPointCount));
      }
    }, 1000);

    return () => {
      clearInterval(updateInterval);
    };
  }, [dataPointCount]);

  const recordRenderTime = (time: number) => {
    monitorRef.current?.recordRenderTime(time);
  };

  const recordProcessingTime = (time: number) => {
    monitorRef.current?.recordProcessingTime(time);
  };

  return {
    metrics,
    recordRenderTime,
    recordProcessingTime,
  };
}
