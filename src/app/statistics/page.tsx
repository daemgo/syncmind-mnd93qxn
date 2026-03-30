"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  customers,
  opportunities,
  contracts,
  followups,
  salespersons,
} from "@/lib/mock/data";
import {
  OPPORTUNITY_STAGE,
  CUSTOMER_SOURCE,
  CUSTOMER_STATUS,
} from "@/lib/dict";
import { TrendingUp, Users, FileText, DollarSign } from "lucide-react";

export default function StatisticsPage() {
  // Time filter - for demo we use all data
  const now = new Date();
  const today = now.toISOString().split("T")[0];
  const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
    .toISOString()
    .split("T")[0];
  const monthStart = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(
    2,
    "0"
  )}-01`;

  // Key metrics
  const todayNewCustomers = customers.filter(
    (c) => c.createdAt.split("T")[0] === today
  ).length;
  const weekNewOpportunities = opportunities.filter(
    (o) => o.createdAt.split("T")[0] >= weekAgo
  ).length;
  const monthDealAmount = contracts
    .filter((c) => c.status === "执行中" && c.signDate >= monthStart)
    .reduce((sum, c) => sum + c.amount, 0);

  // Deal trend (mock monthly data for last 6 months)
  const dealTrend = [
    { month: "10月", amount: 280000 },
    { month: "11月", amount: 320000 },
    { month: "12月", amount: 450000 },
    { month: "1月", amount: 380000 },
    { month: "2月", amount: 520000 },
    { month: "3月", amount: 450000 },
  ];
  const maxTrendAmount = Math.max(...dealTrend.map((d) => d.amount));

  // Opportunity stage distribution
  const stageDistribution = OPPORTUNITY_STAGE.map((stage) => ({
    name: stage.label,
    value: opportunities.filter((o) => o.status === stage.value).length,
    amount: opportunities
      .filter((o) => o.status === stage.value)
      .reduce((sum, o) => sum + o.amount, 0),
  }));

  // Sales ranking
  const salesRanking = salespersons.map((sp) => {
    const dealAmount = contracts
      .filter((c) => c.salesperson === sp.id)
      .reduce((sum, c) => sum + c.amount, 0);
    const dealCount = contracts.filter((c) => c.salesperson === sp.id).length;
    return { name: sp.name, dealAmount, dealCount };
  }).sort((a, b) => b.dealAmount - a.dealAmount);
  const maxDealAmount = salesRanking[0]?.dealAmount || 1;

  // Customer source distribution
  const sourceDistribution = CUSTOMER_SOURCE.map((source) => ({
    name: source.label,
    value: customers.filter((c) => c.source === source.value).length,
  }));

  // Customer status distribution
  const statusDistribution = CUSTOMER_STATUS.map((status) => ({
    name: status.label,
    value: customers.filter((c) => c.status === status.value).length,
    color: status.color,
  }));

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">数据统计</h1>
        <p className="text-sm text-muted-foreground">业务数据分析与业绩统计</p>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">今日新增客户</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{todayNewCustomers}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">本周新增商机</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{weekNewOpportunities}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">本月成交金额</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ¥{(monthDealAmount / 10000).toFixed(0)}万
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">客户总数</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{customers.length}</div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 1 */}
      <div className="grid grid-cols-2 gap-6">
        {/* Deal Trend */}
        <Card>
          <CardHeader>
            <CardTitle>成交金额趋势</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dealTrend.map((item) => (
                <div key={item.month} className="flex items-center gap-4">
                  <div className="w-10 text-sm">{item.month}</div>
                  <div className="flex-1 h-8 bg-muted rounded-md relative overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-md"
                      style={{
                        width: `${(item.amount / maxTrendAmount) * 100}%`,
                      }}
                    />
                  </div>
                  <div className="w-20 text-sm text-right">
                    ¥{(item.amount / 10000).toFixed(0)}万
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Opportunity Stage Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>商机阶段分布</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {stageDistribution.map((stage) => {
                const total = stageDistribution.reduce(
                  (sum, s) => sum + s.value,
                  0
                );
                const percent = total > 0 ? Math.round((stage.value / total) * 100) : 0;
                return (
                  <div key={stage.name} className="flex items-center gap-4">
                    <div className="w-24 text-sm">{stage.name}</div>
                    <div className="flex-1 h-6 bg-muted rounded-md relative overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded-md"
                        style={{ width: `${Math.max(percent, 5)}%` }}
                      />
                    </div>
                    <div className="w-16 text-sm text-right">
                      {stage.value} ({percent}%)
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts Row 2 */}
      <div className="grid grid-cols-2 gap-6">
        {/* Sales Ranking */}
        <Card>
          <CardHeader>
            <CardTitle>销售业绩排行</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {salesRanking.map((item, index) => {
                const width = (item.dealAmount / maxDealAmount) * 100;
                return (
                  <div key={item.name} className="space-y-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-medium">
                          {index + 1}. {item.name}
                        </span>
                        <Badge variant="outline">{item.dealCount}单</Badge>
                      </div>
                      <span className="text-sm font-medium">
                        ¥{(item.dealAmount / 10000).toFixed(0)}万
                      </span>
                    </div>
                    <div className="h-4 bg-muted rounded-md relative overflow-hidden">
                      <div
                        className="h-full bg-purple-500 rounded-md"
                        style={{ width: `${width}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>

        {/* Customer Source Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>客户来源分布</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {sourceDistribution.map((source) => {
                const total = sourceDistribution.reduce(
                  (sum, s) => sum + s.value,
                  0
                );
                const percent = total > 0 ? Math.round((source.value / total) * 100) : 0;
                const colors = [
                  "bg-blue-500",
                  "bg-emerald-500",
                  "bg-purple-500",
                  "bg-orange-500",
                ];
                const colorIndex = sourceDistribution.indexOf(source) % colors.length;
                return (
                  <div key={source.name} className="flex items-center gap-4">
                    <div className="w-24 text-sm">{source.name}</div>
                    <div className="flex-1 h-6 bg-muted rounded-md relative overflow-hidden">
                      <div
                        className={`h-full ${colors[colorIndex]} rounded-md`}
                        style={{ width: `${Math.max(percent, 5)}%` }}
                      />
                    </div>
                    <div className="w-16 text-sm text-right">
                      {source.value} ({percent}%)
                    </div>
                  </div>
                );
              })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Customer Status Distribution */}
      <Card>
        <CardHeader>
          <CardTitle>客户状态分布</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-8">
            {statusDistribution.map((status) => {
              const total = statusDistribution.reduce(
                (sum, s) => sum + s.value,
                0
              );
              const percent = total > 0 ? Math.round((status.value / total) * 100) : 0;
              return (
                <div
                  key={status.name}
                  className="flex flex-col items-center p-4 border rounded-lg"
                >
                  <div className="text-2xl font-bold">{status.value}</div>
                  <div className="text-sm text-muted-foreground">
                    {status.name}
                  </div>
                  <div className="text-xs text-muted-foreground">
                    {percent}%
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
