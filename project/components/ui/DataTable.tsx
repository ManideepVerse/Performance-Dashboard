'use client';

import { memo } from 'react';
import { DataPoint } from '@/lib/types';
import { useVirtualization } from '@/hooks/useVirtualization';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface DataTableProps {
  data: DataPoint[];
  maxRows?: number;
}

const DataTable = memo(function DataTable({
  data,
  maxRows = 1000,
}: DataTableProps) {
  const displayData = data.slice(-maxRows);
  const itemHeight = 40;
  const containerHeight = 400;

  const { visibleItems, totalHeight, offsetY, onScroll } = useVirtualization(
    displayData,
    itemHeight,
    containerHeight
  );

  return (
    <Card>
      <CardHeader>
        <CardTitle>Data Table</CardTitle>
        <div className="text-sm text-muted-foreground">
          Showing last {displayData.length.toLocaleString()} of{' '}
          {data.length.toLocaleString()} points
        </div>
      </CardHeader>
      <CardContent>
        <div
          className="overflow-auto border rounded-md"
          style={{ height: containerHeight }}
          onScroll={onScroll}
        >
          <div style={{ height: totalHeight, position: 'relative' }}>
            <div
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                transform: `translateY(${offsetY}px)`,
              }}
            >
              <table className="w-full">
                <thead className="bg-muted sticky top-0 z-10">
                  <tr>
                    <th className="p-2 text-left font-medium">Timestamp</th>
                    <th className="p-2 text-left font-medium">Value</th>
                    <th className="p-2 text-left font-medium">Category</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleItems.map((item, index) => (
                    <tr
                      key={item.id}
                      className="border-t hover:bg-muted/50"
                      style={{ height: itemHeight }}
                    >
                      <td className="p-2">
                        {new Date(item.timestamp).toLocaleTimeString()}
                      </td>
                      <td className="p-2">{item.value.toFixed(2)}</td>
                      <td className="p-2">{item.category}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
});

export default DataTable;
