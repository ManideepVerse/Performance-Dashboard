import { DataPoint, AggregatedDataPoint } from './types';

export interface CanvasConfig {
  width: number;
  height: number;
  padding: {
    top: number;
    right: number;
    bottom: number;
    left: number;
  };
}

export function getContext2D(
  canvas: HTMLCanvasElement | null
): CanvasRenderingContext2D | null {
  if (!canvas) return null;

  const ctx = canvas.getContext('2d', {
    alpha: false,
    desynchronized: true,
  });

  if (!ctx) return null;

  const dpr = window.devicePixelRatio || 1;
  const rect = canvas.getBoundingClientRect();

  canvas.width = rect.width * dpr;
  canvas.height = rect.height * dpr;

  ctx.scale(dpr, dpr);

  canvas.style.width = `${rect.width}px`;
  canvas.style.height = `${rect.height}px`;

  return ctx;
}

export function clearCanvas(
  ctx: CanvasRenderingContext2D,
  width: number,
  height: number
) {
  ctx.fillStyle = '#ffffff';
  ctx.fillRect(0, 0, width, height);
}

export function getChartDimensions(
  canvas: HTMLCanvasElement,
  config: CanvasConfig
) {
  const rect = canvas.getBoundingClientRect();
  const chartWidth = rect.width - config.padding.left - config.padding.right;
  const chartHeight = rect.height - config.padding.top - config.padding.bottom;

  return {
    width: rect.width,
    height: rect.height,
    chartWidth,
    chartHeight,
    chartLeft: config.padding.left,
    chartTop: config.padding.top,
  };
}

export function getDataBounds(data: DataPoint[] | AggregatedDataPoint[]) {
  if (data.length === 0) {
    return {
      minX: 0,
      maxX: 1,
      minY: 0,
      maxY: 100,
    };
  }

  let minX = Infinity;
  let maxX = -Infinity;
  let minY = Infinity;
  let maxY = -Infinity;

  for (const point of data) {
    minX = Math.min(minX, point.timestamp);
    maxX = Math.max(maxX, point.timestamp);
    minY = Math.min(minY, point.value);
    maxY = Math.max(maxY, point.value);
  }

  const yPadding = (maxY - minY) * 0.1;
  minY -= yPadding;
  maxY += yPadding;

  return { minX, maxX, minY, maxY };
}

export function scalePoint(
  x: number,
  y: number,
  bounds: { minX: number; maxX: number; minY: number; maxY: number },
  dimensions: { chartWidth: number; chartHeight: number; chartLeft: number; chartTop: number }
): { x: number; y: number } {
  const scaleX = dimensions.chartWidth / (bounds.maxX - bounds.minX);
  const scaleY = dimensions.chartHeight / (bounds.maxY - bounds.minY);

  return {
    x: dimensions.chartLeft + (x - bounds.minX) * scaleX,
    y: dimensions.chartTop + dimensions.chartHeight - (y - bounds.minY) * scaleY,
  };
}

export function drawGrid(
  ctx: CanvasRenderingContext2D,
  dimensions: { chartWidth: number; chartHeight: number; chartLeft: number; chartTop: number },
  gridLines: number = 10
) {
  ctx.strokeStyle = '#e5e7eb';
  ctx.lineWidth = 1;

  for (let i = 0; i <= gridLines; i++) {
    const y = dimensions.chartTop + (dimensions.chartHeight / gridLines) * i;
    ctx.beginPath();
    ctx.moveTo(dimensions.chartLeft, y);
    ctx.lineTo(dimensions.chartLeft + dimensions.chartWidth, y);
    ctx.stroke();
  }

  for (let i = 0; i <= gridLines; i++) {
    const x = dimensions.chartLeft + (dimensions.chartWidth / gridLines) * i;
    ctx.beginPath();
    ctx.moveTo(x, dimensions.chartTop);
    ctx.lineTo(x, dimensions.chartTop + dimensions.chartHeight);
    ctx.stroke();
  }
}

export function drawAxes(
  ctx: CanvasRenderingContext2D,
  dimensions: { chartWidth: number; chartHeight: number; chartLeft: number; chartTop: number },
  bounds: { minX: number; maxX: number; minY: number; maxY: number }
) {
  ctx.strokeStyle = '#374151';
  ctx.lineWidth = 2;

  ctx.beginPath();
  ctx.moveTo(dimensions.chartLeft, dimensions.chartTop);
  ctx.lineTo(dimensions.chartLeft, dimensions.chartTop + dimensions.chartHeight);
  ctx.lineTo(
    dimensions.chartLeft + dimensions.chartWidth,
    dimensions.chartTop + dimensions.chartHeight
  );
  ctx.stroke();

  ctx.fillStyle = '#374151';
  ctx.font = '12px sans-serif';
  ctx.textAlign = 'right';
  ctx.textBaseline = 'middle';

  const ySteps = 5;
  for (let i = 0; i <= ySteps; i++) {
    const value = bounds.minY + ((bounds.maxY - bounds.minY) / ySteps) * i;
    const y =
      dimensions.chartTop +
      dimensions.chartHeight -
      (dimensions.chartHeight / ySteps) * i;
    ctx.fillText(
      value.toFixed(1),
      dimensions.chartLeft - 10,
      y
    );
  }
}
