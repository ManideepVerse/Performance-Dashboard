'use client';

import { memo } from 'react';
import { PerformanceMetrics } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Activity, Cpu, Clock, Database } from 'lucide-react';

interface PerformanceMonitorProps {
  metrics: PerformanceMetrics;
}

const PerformanceMonitor = memo(function PerformanceMonitor({
  metrics,
}: PerformanceMonitorProps) {
  const getFpsColor = (fps: number) => {
    if (fps >= 55) return 'text-green-600';
    if (fps >= 30) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Activity className="h-5 w-5" />
          Performance Monitor
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-2 gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Activity className="h-4 w-4" />
              <span>FPS</span>
            </div>
            <div className={`text-2xl font-bold ${getFpsColor(metrics.fps)}`}>
              {metrics.fps}
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Cpu className="h-4 w-4" />
              <span>Memory (MB)</span>
            </div>
            <div className="text-2xl font-bold">
              {metrics.memoryUsage.toFixed(1)}
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              <span>Render (ms)</span>
            </div>
            <div className="text-2xl font-bold">
              {metrics.renderTime.toFixed(2)}
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Database className="h-4 w-4" />
              <span>Data Points</span>
            </div>
            <div className="text-2xl font-bold">
              {metrics.dataPoints.toLocaleString()}
            </div>
          </div>
        </div>

        <div className="mt-4 pt-4 border-t">
          <div className="text-xs text-muted-foreground">
            <div>Target: 60 FPS | Response Time: &lt; 100ms</div>
            <div className="mt-1">
              Status:{' '}
              <span
                className={
                  metrics.fps >= 55 && metrics.renderTime < 100
                    ? 'text-green-600 font-medium'
                    : 'text-yellow-600 font-medium'
                }
              >
                {metrics.fps >= 55 && metrics.renderTime < 100
                  ? 'Optimal'
                  : 'Degraded'}
              </span>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
});

export default PerformanceMonitor;
