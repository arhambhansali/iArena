"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart";

type IncidentTrendsChartProps = {
  data: { month: string; incidents: number }[];
  config: ChartConfig;
};

export function IncidentTrendsChart({
  data,
  config,
}: IncidentTrendsChartProps) {
  return (
    <ChartContainer config={config} className="h-[250px] w-full">
      <AreaChart
        accessibilityLayer
        data={data}
        margin={{
          left: 12,
          right: 12,
        }}
      >
        <CartesianGrid vertical={false} />
        <XAxis
          dataKey="month"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          tickFormatter={(value) => value.slice(0, 3)}
        />
        <YAxis tickLine={false} axisLine={false} tickMargin={8} />
        <ChartTooltip cursor={false} content={<ChartTooltipContent />} />
        <defs>
          <linearGradient id="fillIncidents" x1="0" y1="0" x2="0" y2="1">
            <stop
              offset="5%"
              stopColor="var(--color-incidents)"
              stopOpacity={0.8}
            />
            <stop
              offset="95%"
              stopColor="var(--color-incidents)"
              stopOpacity={0.1}
            />
          </linearGradient>
        </defs>
        <Area
          dataKey="incidents"
          type="natural"
          fill="url(#fillIncidents)"
          fillOpacity={0.4}
          stroke="var(--color-incidents)"
          stackId="a"
        />
      </AreaChart>
    </ChartContainer>
  );
}
