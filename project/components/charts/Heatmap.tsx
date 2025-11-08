'use client';

import { memo, useCallback } from 'react';
import { DataPoint } from '@/lib/types';
import { useChartRenderer } from '@/hooks/useChartRenderer';
import { clearCanvas, getChartDimensions } from '@/lib/canvasUtils';

interface HeatmapProps {
  data: DataPoint[];
  width?: number;
  height?: number;
}

const Heatmap = memo(function Heatmap({
  data,
  width = 800,
  height = 400,
}: HeatmapProps) {
  const renderChart = useCallback(
    (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, chartData: DataPoint[]) => {
      const startTime = performance.now();

      const config = {
        width: canvas.width,
        height: canvas.height,
        padding: { top: 20, right: 80, bottom: 40, left: 60 },
      };

      const dimensions = getChartDimensions(canvas, config);
      const rect = canvas.getBoundingClientRect();

      clearCanvas(ctx, rect.width, rect.height);

      if (chartData.length === 0) {
        return performance.now() - startTime;
      }

      const categories = Array.from(new Set(chartData.map((d) => d.category))).sort();
      const timeSlots = 50;
      const cellWidth = dimensions.chartWidth / timeSlots;
      const cellHeight = dimensions.chartHeight / categories.length;

      const minTime = Math.min(...chartData.map((d) => d.timestamp));
      const maxTime = Math.max(...chartData.map((d) => d.timestamp));
      const timeRange = maxTime - minTime;

      const grid: number[][] = Array(timeSlots)
        .fill(0)
        .map(() => Array(categories.length).fill(0));

      for (const point of chartData) {
        const timeIndex = Math.min(
          timeSlots - 1,
          Math.floor(((point.timestamp - minTime) / timeRange) * timeSlots)
        );
        const catIndex = categories.indexOf(point.category);
        if (catIndex !== -1) {
          grid[timeIndex][catIndex] += point.value;
        }
      }

      let maxValue = 0;
      for (const row of grid) {
        for (const value of row) {
          maxValue = Math.max(maxValue, value);
        }
      }

      for (let i = 0; i < timeSlots; i++) {
        for (let j = 0; j < categories.length; j++) {
          const value = grid[i][j];
          const intensity = maxValue > 0 ? value / maxValue : 0;

          const r = Math.floor(intensity * 239 + 16);
          const g = Math.floor(intensity * 101 + 23);
          const b = Math.floor(intensity * 194 + 62);

          ctx.fillStyle = `rgb(${r}, ${g}, ${b})`;

          const x = dimensions.chartLeft + i * cellWidth;
          const y = dimensions.chartTop + j * cellHeight;

          ctx.fillRect(x, y, cellWidth, cellHeight);
        }
      }

      ctx.strokeStyle = '#e5e7eb';
      ctx.lineWidth = 1;
      for (let i = 0; i <= timeSlots; i++) {
        const x = dimensions.chartLeft + i * cellWidth;
        ctx.beginPath();
        ctx.moveTo(x, dimensions.chartTop);
        ctx.lineTo(x, dimensions.chartTop + dimensions.chartHeight);
        ctx.stroke();
      }
      for (let j = 0; j <= categories.length; j++) {
        const y = dimensions.chartTop + j * cellHeight;
        ctx.beginPath();
        ctx.moveTo(dimensions.chartLeft, y);
        ctx.lineTo(dimensions.chartLeft + dimensions.chartWidth, y);
        ctx.stroke();
      }

      ctx.fillStyle = '#374151';
      ctx.font = '12px sans-serif';
      ctx.textAlign = 'right';
      ctx.textBaseline = 'middle';
      for (let j = 0; j < categories.length; j++) {
        const y = dimensions.chartTop + j * cellHeight + cellHeight / 2;
        ctx.fillText(categories[j], dimensions.chartLeft - 10, y);
      }

      return performance.now() - startTime;
    },
    []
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

export default Heatmap;
