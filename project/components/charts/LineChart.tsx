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

interface LineChartProps {
  data: DataPoint[];
  color?: string;
  width?: number;
  height?: number;
}

const LineChart = memo(function LineChart({
  data,
  color = '#3b82f6',
  width = 800,
  height = 400,
}: LineChartProps) {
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

      ctx.strokeStyle = color;
      ctx.lineWidth = 2;
      ctx.lineJoin = 'round';
      ctx.lineCap = 'round';

      ctx.beginPath();

      let isFirst = true;
      for (let i = 0; i < chartData.length; i++) {
        const point = chartData[i];
        const scaled = scalePoint(
          point.timestamp,
          point.value,
          bounds,
          dimensions
        );

        if (isFirst) {
          ctx.moveTo(scaled.x, scaled.y);
          isFirst = false;
        } else {
          ctx.lineTo(scaled.x, scaled.y);
        }
      }

      ctx.stroke();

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

export default LineChart;
