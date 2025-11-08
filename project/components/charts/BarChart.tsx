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

interface BarChartProps {
  data: DataPoint[];
  color?: string;
  width?: number;
  height?: number;
}

const BarChart = memo(function BarChart({
  data,
  color = '#10b981',
  width = 800,
  height = 400,
}: BarChartProps) {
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

      ctx.fillStyle = color;

      const barWidth = Math.max(1, dimensions.chartWidth / chartData.length);

      for (let i = 0; i < chartData.length; i++) {
        const point = chartData[i];
        const scaledTop = scalePoint(
          point.timestamp,
          point.value,
          bounds,
          dimensions
        );
        const scaledBottom = scalePoint(
          point.timestamp,
          bounds.minY,
          bounds,
          dimensions
        );

        const x = scaledTop.x - barWidth / 2;
        const y = scaledTop.y;
        const height = scaledBottom.y - scaledTop.y;

        ctx.fillRect(x, y, barWidth, height);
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

export default BarChart;
