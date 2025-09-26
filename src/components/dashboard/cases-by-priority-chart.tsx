"use client";

import { Bar, BarChart, CartesianGrid, XAxis } from "recharts";
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart";

type CasesByPriorityChartProps = {
    data: { priority: string; cases: number; fill: string }[];
    config: ChartConfig;
};

export function CasesByPriorityChart({ data, config }: CasesByPriorityChartProps) {
    return (
        <ChartContainer config={config} className="min-h-[200px] w-full">
          <BarChart accessibilityLayer data={data}>
            <CartesianGrid vertical={false} />
            <XAxis
              dataKey="priority"
              tickLine={false}
              tickMargin={10}
              axisLine={false}
            />
            <ChartTooltip
              cursor={false}
              content={<ChartTooltipContent hideLabel />}
            />
            <Bar dataKey="cases" radius={8}>
            </Bar>
          </BarChart>
        </ChartContainer>
    )
}
