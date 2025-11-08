import { PerformanceMetrics } from './types';

export class PerformanceMonitor {
  private frameCount = 0;
  private lastTime = performance.now();
  private fps = 60;
  private renderTimes: number[] = [];
  private processingTimes: number[] = [];

  constructor() {
    if (typeof window !== 'undefined' && 'memory' in performance) {
      this.startMonitoring();
    }
  }

  private startMonitoring() {
    const updateFPS = () => {
      const currentTime = performance.now();
      const delta = currentTime - this.lastTime;

      if (delta >= 1000) {
        this.fps = Math.round((this.frameCount * 1000) / delta);
        this.frameCount = 0;
        this.lastTime = currentTime;
      }

      this.frameCount++;
      requestAnimationFrame(updateFPS);
    };

    requestAnimationFrame(updateFPS);
  }

  recordRenderTime(time: number) {
    this.renderTimes.push(time);
    if (this.renderTimes.length > 60) {
      this.renderTimes.shift();
    }
  }

  recordProcessingTime(time: number) {
    this.processingTimes.push(time);
    if (this.processingTimes.length > 60) {
      this.processingTimes.shift();
    }
  }

  getMetrics(dataPoints: number): PerformanceMetrics {
    const avgRenderTime =
      this.renderTimes.length > 0
        ? this.renderTimes.reduce((a, b) => a + b, 0) / this.renderTimes.length
        : 0;

    const avgProcessingTime =
      this.processingTimes.length > 0
        ? this.processingTimes.reduce((a, b) => a + b, 0) /
          this.processingTimes.length
        : 0;

    let memoryUsage = 0;
    if (typeof window !== 'undefined' && 'memory' in performance) {
      const memory = (performance as any).memory;
      memoryUsage = Math.round(memory.usedJSHeapSize / 1048576);
    }

    return {
      fps: this.fps,
      memoryUsage,
      renderTime: Math.round(avgRenderTime * 100) / 100,
      dataProcessingTime: Math.round(avgProcessingTime * 100) / 100,
      dataPoints,
    };
  }
}

export function measurePerformance<T>(
  fn: () => T,
  label?: string
): { result: T; duration: number } {
  const start = performance.now();
  const result = fn();
  const duration = performance.now() - start;

  if (label && duration > 16.67) {
    console.warn(`Performance warning: ${label} took ${duration.toFixed(2)}ms`);
  }

  return { result, duration };
}
