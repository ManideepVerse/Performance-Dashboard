'use client';

import { memo, useCallback } from 'react';
import { DataPoint } from '@/lib/types';
import { useChartRenderer } from '@/hooks/useChartRenderer';
import {
  clearCanvas,
  getChartDimensions,
  getDataBounds,
  scalePoint,
  drawGrid,
  drawAxes,
} from '@/lib/canvasUtils';

interface ScatterPlotProps {
  data: DataPoint[];
  color?: string;
  width?: number;
  height?: number;
}

const CATEGORY_COLORS: Record<string, string> = {
  A: '#ef4444',
  B: '#3b82f6',
  C: '#10b981',
  D: '#f59e0b',
  E: '#8b5cf6',
};

const ScatterPlot = memo(function ScatterPlot({
  data,
  color = '#3b82f6',
  width = 800,
  height = 400,
}: ScatterPlotProps) {
  const renderChart = useCallback(
    (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, chartData: DataPoint[]) => {
      const startTime = performance.now();

      const config = {
        width: canvas.width,
        height: canvas.height,
        padding: { top: 20, right: 20, bottom: 40, left: 60 },
      };

      const dimensions = getChartDimensions(canvas, config);
      const rect = canvas.getBoundingClientRect();

      clearCanvas(ctx, rect.width, rect.height);

      if (chartData.length === 0) {
        return performance.now() - startTime;
      }

      const bounds = getDataBounds(chartData);

      drawGrid(ctx, dimensions, 10);
      drawAxes(ctx, dimensions, bounds);

      const radius = Math.max(2, Math.min(4, 1000 / Math.sqrt(chartData.length)));

      for (let i = 0; i < chartData.length; i++) {
        const point = chartData[i];
        const scaled = scalePoint(
          point.timestamp,
          point.value,
          bounds,
          dimensions
        );

        ctx.fillStyle = CATEGORY_COLORS[point.category] || color;
        ctx.beginPath();
        ctx.arc(scaled.x, scaled.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      return performance.now() - startTime;
    },
    [color]
  );

  const { canvasRef } = useChartRenderer(data, renderChart);

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      style={{ width: '100%', height: '100%' }}
    />
  );
});

export default ScatterPlot;
