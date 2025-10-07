'use client';

import { useMemo } from 'react';
import { Pie, PieChart, Cell } from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartLegend,
  ChartLegendContent,
} from '@/components/ui/chart';

type DifficultyChartProps = {
  data: { difficulty: 'Beginner' | 'Intermediate' | 'Advanced' }[];
};

const chartConfig = {
  Beginner: {
    label: 'Beginner',
    color: 'hsl(var(--chart-1))',
  },
  Intermediate: {
    label: 'Intermediate',
    color: 'hsl(var(--chart-2))',
  },
  Advanced: {
    label: 'Advanced',
    color: 'hsl(var(--chart-3))',
  },
};

const COLORS = Object.values(chartConfig).map((config) => config.color);

export default function DifficultyChart({ data }: DifficultyChartProps) {
  const chartData = useMemo(() => {
    const counts = data.reduce(
      (acc, item) => {
        acc[item.difficulty] = (acc[item.difficulty] || 0) + 1;
        return acc;
      },
      {} as Record<'Beginner' | 'Intermediate' | 'Advanced', number>
    );

    return Object.entries(counts).map(([name, value]) => ({
      name,
      value,
    }));
  }, [data]);

  if (chartData.length === 0) {
    return <p className="text-center text-muted-foreground">No project data to display.</p>
  }

  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <PieChart>
        <ChartTooltip content={<ChartTooltipContent nameKey="name" />} />
        <Pie data={chartData} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={80} fill="#8884d8" label>
             {chartData.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <ChartLegend content={<ChartLegendContent nameKey="name" />} />
      </PieChart>
    </ChartContainer>
  );
}
