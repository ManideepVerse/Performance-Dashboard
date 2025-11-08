'use client';

import { useRef, useEffect, useCallback } from 'react';
import { DataPoint, AggregatedDataPoint } from '@/lib/types';
import { getContext2D } from '@/lib/canvasUtils';

export function useChartRenderer<T extends DataPoint | AggregatedDataPoint>(
  data: T[],
  renderFunction: (
    ctx: CanvasRenderingContext2D,
    canvas: HTMLCanvasElement,
    data: T[]
  ) => number
) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationFrameRef = useRef<number | null>(null);
  const lastRenderTimeRef = useRef<number>(0);
  const renderCallbackRef = useRef(renderFunction);

  useEffect(() => {
    renderCallbackRef.current = renderFunction;
  }, [renderFunction]);

  const render = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = getContext2D(canvas);
    if (!ctx) return;

    const startTime = performance.now();
    renderCallbackRef.current(ctx, canvas, data);
    const renderTime = performance.now() - startTime;

    lastRenderTimeRef.current = renderTime;
  }, [data]);

  useEffect(() => {
    render();
  }, [render]);

  const forceRender = useCallback(() => {
    if (animationFrameRef.current) {
      cancelAnimationFrame(animationFrameRef.current);
    }
    animationFrameRef.current = requestAnimationFrame(render);
  }, [render]);

  useEffect(() => {
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, []);

  return {
    canvasRef,
    forceRender,
    lastRenderTime: lastRenderTimeRef.current,
  };
}
