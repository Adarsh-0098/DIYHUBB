'use client';
import { Bar, BarChart, CartesianGrid, XAxis, YAxis } from 'recharts';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';

const chartData = [
  { month: 'January', projects: 186, listings: 80 },
  { month: 'February', projects: 305, listings: 200 },
  { month: 'March', projects: 237, listings: 120 },
  { month: 'April', projects: 73, listings: 190 },
  { month: 'May', projects: 209, listings: 130 },
  { month: 'June', projects: 214, listings: 140 },
];

const chartConfig = {
  projects: {
    label: 'Projects',
    color: 'hsl(var(--chart-1))',
  },
  listings: {
    label: 'Listings',
    color: 'hsl(var(--chart-2))',
  },
};

export default function OverviewChart() {
  return (
    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
      <BarChart accessibilityLayer data={chartData}>
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          tickMargin={10}
          axisLine={false}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis />
        <ChartTooltip content={<ChartTooltipContent />} />
        <Bar dataKey="projects" fill="var(--color-projects)" radius={4} />
        <Bar dataKey="listings" fill="var(--color-listings)" radius={4} />
      </BarChart>
    </ChartContainer>
  );
}
