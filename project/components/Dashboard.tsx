'use client';

import { memo, useState } from 'react';
import { useData } from '@/components/providers/DataProvider';
import LineChart from '@/components/charts/LineChart';
import BarChart from '@/components/charts/BarChart';
import ScatterPlot from '@/components/charts/ScatterPlot';
import Heatmap from '@/components/charts/Heatmap';
import FilterPanel from '@/components/controls/FilterPanel';
import TimeRangeSelector from '@/components/controls/TimeRangeSelector';
import DataTable from '@/components/ui/DataTable';
import PerformanceMonitor from '@/components/ui/PerformanceMonitor';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Play, Pause, Trash2 } from 'lucide-react';

const Dashboard = memo(function Dashboard() {
  const {
    filteredData,
    filter,
    isStreaming,
    metrics,
    setFilter,
    setIsStreaming,
    clearData,
    setTimeRange,
  } = useData();

  const [activeChart, setActiveChart] = useState<'line' | 'bar' | 'scatter' | 'heatmap'>('line');

  return (
    <div className="min-h-screen bg-background p-4 md:p-6">
      <div className="max-w-[1600px] mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">
              Performance Dashboard
            </h1>
            <p className="text-muted-foreground">
              Real-time data visualization with 10,000+ points at 60fps
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          <div className="lg:col-span-1 space-y-6">
            <PerformanceMonitor metrics={metrics} />

            <Card>
              <CardHeader>
                <CardTitle>Controls</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <Label htmlFor="streaming" className="flex items-center gap-2">
                    Real-time Updates
                  </Label>
                  <div className="flex items-center gap-2">
                    <Switch
                      id="streaming"
                      checked={isStreaming}
                      onCheckedChange={setIsStreaming}
                    />
                    {isStreaming ? (
                      <Pause className="h-4 w-4 text-green-600" />
                    ) : (
                      <Play className="h-4 w-4" />
                    )}
                  </div>
                </div>

                <Button
                  variant="destructive"
                  size="sm"
                  onClick={clearData}
                  className="w-full"
                >
                  <Trash2 className="h-4 w-4 mr-2" />
                  Clear Data
                </Button>
              </CardContent>
            </Card>

            <TimeRangeSelector
              dataLength={filteredData.length}
              onRangeSelect={setTimeRange}
            />

            <FilterPanel filter={filter} onFilterChange={setFilter} />
          </div>

          <div className="lg:col-span-3 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Chart Visualization</CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs value={activeChart} onValueChange={(v) => setActiveChart(v as any)}>
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="line">Line</TabsTrigger>
                    <TabsTrigger value="bar">Bar</TabsTrigger>
                    <TabsTrigger value="scatter">Scatter</TabsTrigger>
                    <TabsTrigger value="heatmap">Heatmap</TabsTrigger>
                  </TabsList>

                  <TabsContent value="line" className="mt-6">
                    <div className="w-full h-[400px]">
                      <LineChart data={filteredData} />
                    </div>
                  </TabsContent>

                  <TabsContent value="bar" className="mt-6">
                    <div className="w-full h-[400px]">
                      <BarChart data={filteredData} />
                    </div>
                  </TabsContent>

                  <TabsContent value="scatter" className="mt-6">
                    <div className="w-full h-[400px]">
                      <ScatterPlot data={filteredData} />
                    </div>
                  </TabsContent>

                  <TabsContent value="heatmap" className="mt-6">
                    <div className="w-full h-[400px]">
                      <Heatmap data={filteredData} />
                    </div>
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            <DataTable data={filteredData} maxRows={1000} />
          </div>
        </div>
      </div>
    </div>
  );
});

export default Dashboard;
