export interface DataPoint {
  timestamp: number;
  value: number;
  category: string;
  id: string;
}

export interface ChartConfig {
  type: 'line' | 'bar' | 'scatter' | 'heatmap';
  dataKey: string;
  color: string;
  visible: boolean;
}

export interface PerformanceMetrics {
  fps: number;
  memoryUsage: number;
  renderTime: number;
  dataProcessingTime: number;
  dataPoints: number;
}

export interface FilterConfig {
  category?: string;
  minValue?: number;
  maxValue?: number;
  startTime?: number;
  endTime?: number;
}

export interface TimeRange {
  start: number;
  end: number;
}

export type AggregationPeriod = '1min' | '5min' | '1hour' | 'none';

export interface AggregatedDataPoint {
  timestamp: number;
  value: number;
  min: number;
  max: number;
  count: number;
  category: string;
}
