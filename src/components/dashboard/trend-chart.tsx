"use client";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import type { TrendDataPoint } from "@/types/dashboard";

interface TrendChartProps {
  data: TrendDataPoint[];
  title?: string;
  color?: string;
  secondaryColor?: string;
  unit?: string;
}

const defaultChartConfig: ChartConfig = {
  value: { label: "数值", color: "var(--color-chart-1)" },
  secondaryValue: { label: "辅助值", color: "var(--color-chart-2)" },
};

export function TrendChart({
  data,
  title = "趋势",
  color = "var(--color-chart-1)",
  unit = "%",
}: TrendChartProps) {
  return (
    <Card className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium text-slate-200">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={defaultChartConfig} className="h-[180px] w-full">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-700" />
            <XAxis
              dataKey="date"
              className="text-xs"
              tick={{ fill: "var(--color-muted-foreground)" }}
              tickLine={false}
              axisLine={{ stroke: "var(--color-border)" }}
            />
            <YAxis
              className="text-xs"
              tick={{ fill: "var(--color-muted-foreground)" }}
              tickLine={false}
              axisLine={{ stroke: "var(--color-border)" }}
              domain={["auto", "auto"]}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={2}
              dot={{ r: 4, fill: color, strokeWidth: 0 }}
              activeDot={{ r: 6, fill: color, strokeWidth: 0 }}
            />
          </LineChart>
        </ChartContainer>
        <div className="mt-2 text-center">
          <span className="text-xs text-slate-500">
            近7天 {unit}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

interface BarChartProps {
  data: TrendDataPoint[];
  title?: string;
  color?: string;
  unit?: string;
}

export function MaintenanceCostChart({
  data,
  title = "维护成本趋势",
  color = "var(--color-chart-3)",
  unit = "万元",
}: BarChartProps) {
  return (
    <Card className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium text-slate-200">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={defaultChartConfig} className="h-[180px] w-full">
          <BarChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-700" />
            <XAxis
              dataKey="date"
              className="text-xs"
              tick={{ fill: "var(--color-muted-foreground)" }}
              tickLine={false}
              axisLine={{ stroke: "var(--color-border)" }}
            />
            <YAxis
              className="text-xs"
              tick={{ fill: "var(--color-muted-foreground)" }}
              tickLine={false}
              axisLine={{ stroke: "var(--color-border)" }}
              domain={["auto", "auto"]}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar
              dataKey="value"
              fill={color}
              radius={[4, 4, 0, 0]}
            />
          </BarChart>
        </ChartContainer>
        <div className="mt-2 text-center">
          <span className="text-xs text-slate-500">
            近7天 ({unit})
          </span>
        </div>
      </CardContent>
    </Card>
  );
}

// Combined OEE Trend with availability, performance, quality
interface OEETrendChartProps {
  data: Array<{
    date: string;
    oee: number;
    availability: number;
    performance: number;
    quality: number;
  }>;
  title?: string;
}

export function OEETrendChart({
  data,
  title = "OEE趋势分析",
}: OEETrendChartProps) {
  const oeeConfig: ChartConfig = {
    oee: { label: "OEE", color: "var(--color-chart-1)" },
    availability: { label: "可用率", color: "var(--color-chart-2)" },
    performance: { label: "性能率", color: "var(--color-chart-3)" },
    quality: { label: "质量率", color: "var(--color-chart-4)" },
  };

  return (
    <Card className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all h-full">
      <CardHeader className="pb-2">
        <CardTitle className="text-base font-medium text-slate-200">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <ChartContainer config={oeeConfig} className="h-[200px] w-full">
          <LineChart data={data}>
            <CartesianGrid strokeDasharray="3 3" className="stroke-slate-700" />
            <XAxis
              dataKey="date"
              className="text-xs"
              tick={{ fill: "var(--color-muted-foreground)" }}
              tickLine={false}
              axisLine={{ stroke: "var(--color-border)" }}
            />
            <YAxis
              className="text-xs"
              tick={{ fill: "var(--color-muted-foreground)" }}
              tickLine={false}
              axisLine={{ stroke: "var(--color-border)" }}
              domain={[70, 100]}
            />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line
              type="monotone"
              dataKey="oee"
              stroke="var(--color-chart-1)"
              strokeWidth={2}
              dot={{ r: 3, fill: "var(--color-chart-1)", strokeWidth: 0 }}
            />
            <Line
              type="monotone"
              dataKey="availability"
              stroke="var(--color-chart-2)"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              dot={{ r: 2, fill: "var(--color-chart-2)", strokeWidth: 0 }}
            />
            <Line
              type="monotone"
              dataKey="performance"
              stroke="var(--color-chart-3)"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              dot={{ r: 2, fill: "var(--color-chart-3)", strokeWidth: 0 }}
            />
            <Line
              type="monotone"
              dataKey="quality"
              stroke="var(--color-chart-4)"
              strokeWidth={1.5}
              strokeDasharray="4 4"
              dot={{ r: 2, fill: "var(--color-chart-4)", strokeWidth: 0 }}
            />
          </LineChart>
        </ChartContainer>
        {/* Legend */}
        <div className="mt-3 flex flex-wrap gap-4 justify-center">
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-0.5 bg-[var(--color-chart-1)]" />
            <span className="text-xs text-slate-400">OEE</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-0.5 border-t-2 border-dashed border-[var(--color-chart-2)]" />
            <span className="text-xs text-slate-400">可用率</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-0.5 border-t-2 border-dashed border-[var(--color-chart-3)]" />
            <span className="text-xs text-slate-400">性能率</span>
          </div>
          <div className="flex items-center gap-1.5">
            <div className="w-3 h-0.5 border-t-2 border-dashed border-[var(--color-chart-4)]" />
            <span className="text-xs text-slate-400">质量率</span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
