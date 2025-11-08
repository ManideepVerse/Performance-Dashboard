'use client';

import { memo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';

interface TimeRangeSelectorProps {
  dataLength: number;
  onRangeSelect: (minutes: number) => void;
}

const TimeRangeSelector = memo(function TimeRangeSelector({
  dataLength,
  onRangeSelect,
}: TimeRangeSelectorProps) {
  const ranges = [
    { label: 'Last 1 min', value: 1 },
    { label: 'Last 5 min', value: 5 },
    { label: 'Last 15 min', value: 15 },
    { label: 'Last 1 hour', value: 60 },
    { label: 'All Data', value: -1 },
  ];

  return (
    <Card>
      <CardHeader>
        <CardTitle>Time Range</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="text-sm text-muted-foreground">
          Total data points: {dataLength.toLocaleString()}
        </div>
        <div className="flex flex-wrap gap-2">
          {ranges.map((range) => (
            <Button
              key={range.value}
              variant="outline"
              size="sm"
              onClick={() => onRangeSelect(range.value)}
            >
              {range.label}
            </Button>
          ))}
        </div>
      </CardContent>
    </Card>
  );
});

export default TimeRangeSelector;
