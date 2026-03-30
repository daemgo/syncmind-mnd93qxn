"use client";

import {
  LineChart,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { ChartConfig, ChartContainer, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { OEEData, FaultData, MaintenanceData, SparepartsData, WorkOrderData } from "@/types/reports";

const chartConfig: ChartConfig = {
  oee: { label: "OEE", color: "var(--color-chart-1)" },
  availability: { label: "可用率", color: "var(--color-chart-1)" },
  performance: { label: "性能率", color: "var(--color-chart-2)" },
  quality: { label: "质量率", color: "var(--color-chart-3)" },
  count: { label: "故障次数", color: "var(--color-chart-1)" },
  mtbf: { label: "MTBF", color: "var(--color-chart-2)" },
  hours: { label: "工时", color: "var(--color-chart-1)" },
  cost: { label: "成本", color: "var(--color-chart-2)" },
  quantity: { label: "数量", color: "var(--color-chart-1)" },
  amount: { label: "金额", color: "var(--color-chart-2)" },
  responseTime: { label: "响应时间", color: "var(--color-chart-1)" },
  processingTime: { label: "处理时间", color: "var(--color-chart-2)" },
  completionRate: { label: "完成率", color: "var(--color-chart-3)" },
};

interface OOEReportChartProps {
  data: OEEData;
}

export function OOEReportChart({ data }: OOEReportChartProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">OEE趋势分析</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[280px] w-full">
            <LineChart data={data.trend}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="month"
                className="text-xs"
                tick={{ fill: "var(--color-muted-foreground)" }}
              />
              <YAxis
                className="text-xs"
                tick={{ fill: "var(--color-muted-foreground)" }}
                domain={[60, 100]}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="oee"
                stroke="var(--color-chart-1)"
                strokeWidth={2}
                dot={{ r: 4, fill: "var(--color-chart-1)" }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="hover:shadow-md transition-shadow">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">三率对比</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[280px] w-full">
            <LineChart data={data.trend}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="month"
                className="text-xs"
                tick={{ fill: "var(--color-muted-foreground)" }}
              />
              <YAxis
                className="text-xs"
                tick={{ fill: "var(--color-muted-foreground)" }}
                domain={[80, 100]}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="availability"
                stroke="var(--color-chart-1)"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="performance"
                stroke="var(--color-chart-2)"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
              <Line
                type="monotone"
                dataKey="quality"
                stroke="var(--color-chart-3)"
                strokeWidth={2}
                dot={{ r: 4 }}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}

interface FaultReportChartProps {
  data: FaultData;
}

export function FaultReportChart({ data }: FaultReportChartProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">故障次数趋势</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[280px] w-full">
            <BarChart data={data.trend}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="month"
                className="text-xs"
                tick={{ fill: "var(--color-muted-foreground)" }}
              />
              <YAxis
                className="text-xs"
                tick={{ fill: "var(--color-muted-foreground)" }}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Bar dataKey="count" fill="var(--color-chart-1)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="hover:shadow-md transition-shadow">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">故障类型分布</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[220px] w-full">
            <PieChart>
              <ChartTooltip content={<ChartTooltipContent />} />
              <Pie
                data={data.distribution}
                dataKey="count"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                strokeWidth={2}
                stroke="var(--color-background)"
              >
                {data.distribution.map((entry) => (
                  <Cell key={entry.name} fill={entry.fill} />
                ))}
              </Pie>
            </PieChart>
          </ChartContainer>
          <div className="mt-2 grid grid-cols-2 gap-2">
            {data.distribution.map((item) => (
              <div key={item.name} className="flex items-center gap-2 text-xs">
                <span
                  className="h-2 w-2 rounded-full"
                  style={{ backgroundColor: item.fill }}
                />
                <span className="text-muted-foreground">{item.name}</span>
                <span className="ml-auto font-medium">{item.count}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

interface MaintenanceReportChartProps {
  data: MaintenanceData;
}

export function MaintenanceReportChart({ data }: MaintenanceReportChartProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">维护次数趋势</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[280px] w-full">
            <LineChart data={data.trend}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="month"
                className="text-xs"
                tick={{ fill: "var(--color-muted-foreground)" }}
              />
              <YAxis
                className="text-xs"
                tick={{ fill: "var(--color-muted-foreground)" }}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="count"
                stroke="var(--color-chart-1)"
                strokeWidth={2}
                dot={{ r: 4, fill: "var(--color-chart-1)" }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="hover:shadow-md transition-shadow">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">维护成本趋势</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[280px] w-full">
            <BarChart data={data.trend}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="month"
                className="text-xs"
                tick={{ fill: "var(--color-muted-foreground)" }}
              />
              <YAxis
                className="text-xs"
                tick={{ fill: "var(--color-muted-foreground)" }}
              />
              <ChartTooltip
                content={<ChartTooltipContent formatter={(value) => `¥${value}`} />}
              />
              <Bar dataKey="cost" fill="var(--color-chart-2)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}

interface SparepartsReportChartProps {
  data: SparepartsData;
}

export function SparepartsReportChart({ data }: SparepartsReportChartProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">出库金额趋势</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[280px] w-full">
            <BarChart data={data.trend}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="month"
                className="text-xs"
                tick={{ fill: "var(--color-muted-foreground)" }}
              />
              <YAxis
                className="text-xs"
                tick={{ fill: "var(--color-muted-foreground)" }}
              />
              <ChartTooltip
                content={<ChartTooltipContent formatter={(value) => `¥${value}`} />}
              />
              <Bar dataKey="amount" fill="var(--color-chart-3)" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="hover:shadow-md transition-shadow">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">TOP5消耗备件</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {data.topSpareparts.map((item, index) => (
              <div key={item.code} className="flex items-center gap-3">
                <span className="text-xs font-medium text-muted-foreground w-4">
                  {index + 1}
                </span>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium truncate">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.code}</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-medium">
                    {item.quantity}
                    <span className="text-xs text-muted-foreground ml-1">件</span>
                  </p>
                  <p className="text-xs text-muted-foreground">
                    ¥{item.amount.toLocaleString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

interface WorkOrderReportChartProps {
  data: WorkOrderData;
}

export function WorkOrderReportChart({ data }: WorkOrderReportChartProps) {
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <Card className="hover:shadow-md transition-shadow">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">工单数量与完成率趋势</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[280px] w-full">
            <LineChart data={data.trend}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="month"
                className="text-xs"
                tick={{ fill: "var(--color-muted-foreground)" }}
              />
              <YAxis
                className="text-xs"
                tick={{ fill: "var(--color-muted-foreground)" }}
                yAxisId="left"
              />
              <YAxis
                className="text-xs"
                tick={{ fill: "var(--color-muted-foreground)" }}
                yAxisId="right"
                domain={[80, 100]}
                orientation="right"
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="count"
                stroke="var(--color-chart-1)"
                strokeWidth={2}
                dot={{ r: 4 }}
                yAxisId="left"
              />
              <Line
                type="monotone"
                dataKey="completionRate"
                stroke="var(--color-chart-2)"
                strokeWidth={2}
                dot={{ r: 4 }}
                yAxisId="right"
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>

      <Card className="hover:shadow-md transition-shadow">
        <CardHeader className="pb-2">
          <CardTitle className="text-base font-medium">响应与处理时间趋势</CardTitle>
        </CardHeader>
        <CardContent>
          <ChartContainer config={chartConfig} className="h-[280px] w-full">
            <LineChart data={data.trend}>
              <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
              <XAxis
                dataKey="month"
                className="text-xs"
                tick={{ fill: "var(--color-muted-foreground)" }}
              />
              <YAxis
                className="text-xs"
                tick={{ fill: "var(--color-muted-foreground)" }}
              />
              <ChartTooltip content={<ChartTooltipContent />} />
              <Line
                type="monotone"
                dataKey="responseTime"
                stroke="var(--color-chart-1)"
                strokeWidth={2}
                dot={{ r: 4 }}
                name="响应时间(分钟)"
              />
              <Line
                type="monotone"
                dataKey="processingTime"
                stroke="var(--color-chart-2)"
                strokeWidth={2}
                dot={{ r: 4 }}
                name="处理时间(小时)"
              />
            </LineChart>
          </ChartContainer>
        </CardContent>
      </Card>
    </div>
  );
}
