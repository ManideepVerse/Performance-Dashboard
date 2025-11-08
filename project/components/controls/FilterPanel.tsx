'use client';

import { memo } from 'react';
import { FilterConfig } from '@/lib/types';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface FilterPanelProps {
  filter: FilterConfig;
  onFilterChange: (filter: FilterConfig) => void;
}

const FilterPanel = memo(function FilterPanel({
  filter,
  onFilterChange,
}: FilterPanelProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Filters</CardTitle>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2">
          <Label htmlFor="category">Category</Label>
          <Select
            value={filter.category || 'all'}
            onValueChange={(value) =>
              onFilterChange({
                ...filter,
                category: value === 'all' ? undefined : value,
              })
            }
          >
            <SelectTrigger id="category">
              <SelectValue placeholder="Select category" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Categories</SelectItem>
              <SelectItem value="A">Category A</SelectItem>
              <SelectItem value="B">Category B</SelectItem>
              <SelectItem value="C">Category C</SelectItem>
              <SelectItem value="D">Category D</SelectItem>
              <SelectItem value="E">Category E</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="space-y-2">
          <Label htmlFor="minValue">Min Value</Label>
          <Input
            id="minValue"
            type="number"
            value={filter.minValue ?? ''}
            onChange={(e) =>
              onFilterChange({
                ...filter,
                minValue: e.target.value ? parseFloat(e.target.value) : undefined,
              })
            }
            placeholder="Min value"
          />
        </div>

        <div className="space-y-2">
          <Label htmlFor="maxValue">Max Value</Label>
          <Input
            id="maxValue"
            type="number"
            value={filter.maxValue ?? ''}
            onChange={(e) =>
              onFilterChange({
                ...filter,
                maxValue: e.target.value ? parseFloat(e.target.value) : undefined,
              })
            }
            placeholder="Max value"
          />
        </div>
      </CardContent>
    </Card>
  );
});

export default FilterPanel;
