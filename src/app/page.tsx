"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  customers,
  opportunities,
  contracts,
  followups,
} from "@/lib/mock/data";
import { getDictColor } from "@/lib/dict";
import { Users, TrendingUp, FileText, DollarSign } from "lucide-react";

export default function DashboardPage() {
  // Calculate stats
  const totalCustomers = customers.length;
  const totalOpportunities = opportunities.length;
  const totalContracts = contracts.length;
  const totalRevenue = contracts
    .filter((c) => c.paymentStatus === "已回款")
    .reduce((sum, c) => sum + c.paymentAmount, 0);

  // Opportunity funnel data
  const opportunityFunnel = [
    { stage: "线索获取", value: opportunities.filter((o) => o.status === "线索获取").length },
    { stage: "需求确认", value: opportunities.filter((o) => o.status === "需求确认").length },
    { stage: "方案制定", value: opportunities.filter((o) => o.status === "方案制定").length },
    { stage: "商务谈判", value: opportunities.filter((o) => o.status === "商务谈判").length },
    { stage: "合同签订", value: opportunities.filter((o) => o.status === "合同签订").length },
  ];

  // Revenue by month (mock data)
  const revenueTrend = [
    { month: "1月", revenue: 280000 },
    { month: "2月", revenue: 320000 },
    { month: "3月", revenue: 450000 },
  ];

  // Customer by industry (mock data)
  const customerByIndustry = [
    { name: "IT", value: 1 },
    { name: "金融", value: 1 },
    { name: "制造", value: 1 },
    { name: "零售", value: 1 },
    { name: "医疗", value: 1 },
  ];

  // Recent opportunities
  const recentOpportunities = opportunities.slice(0, 5);
  const recentFollowups = followups.slice(0, 5);
  const recentContracts = contracts.slice(0, 5);

  const getOpportunityStatusColor = (status: string) => {
    const color = getDictColor("opportunityStage", status);
    switch (color) {
      case "green":
        return "default";
      case "yellow":
        return "secondary";
      case "red":
        return "destructive";
      default:
        return "outline";
    }
  };

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">仪表盘</h1>
        <p className="text-sm text-muted-foreground">CRM 系统概览</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-4 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">客户总数</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCustomers}</div>
            <p className="text-xs text-muted-foreground">
              成交客户 {customers.filter((c) => c.status === "成交客户").length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">销售机会</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalOpportunities}</div>
            <p className="text-xs text-muted-foreground">
              进行中 {opportunities.filter((o) => !["已成交", "已失败"].includes(o.status)).length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">合同总数</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalContracts}</div>
            <p className="text-xs text-muted-foreground">
              执行中 {contracts.filter((c) => c.status === "执行中").length}
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">总收入</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ¥{totalRevenue.toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">
              已回款总额
            </p>
          </CardContent>
        </Card>
      </div>

      {/* Charts and Tables */}
      <div className="grid grid-cols-3 gap-6">
        {/* Opportunity Funnel */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">销售漏斗</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {opportunityFunnel.map((item) => (
                <div key={item.stage} className="flex items-center gap-4">
                  <div className="w-12 text-sm">{item.stage}</div>
                  <div className="flex-1 h-6 bg-muted rounded-md relative overflow-hidden">
                    <div
                      className="h-full bg-primary rounded-md"
                      style={{
                        width: `${Math.max(
                          (item.value / Math.max(...opportunityFunnel.map((f) => f.value))) * 100,
                          10
                        )}%`,
                      }}
                    />
                  </div>
                  <div className="w-6 text-sm text-right">{item.value}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Revenue Trend */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">月度收入趋势</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {revenueTrend.map((item) => (
                <div key={item.month} className="flex items-center gap-4">
                  <div className="w-10 text-sm">{item.month}</div>
                  <div className="flex-1 h-6 bg-muted rounded-md relative overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-md"
                      style={{
                        width: `${(item.revenue / Math.max(...revenueTrend.map((r) => r.revenue))) * 100}%`,
                      }}
                    />
                  </div>
                  <div className="w-20 text-sm text-right">
                    ¥{(item.revenue / 1000).toFixed(0)}k
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Customer by Industry */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">客户行业分布</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {customerByIndustry.map((item, index) => (
                <div key={item.name} className="flex items-center gap-4">
                  <div className="w-12 text-sm">{item.name}</div>
                  <div className="flex-1 h-6 bg-muted rounded-md relative overflow-hidden">
                    <div
                      className="h-full rounded-md"
                      style={{
                        width: `${(item.value / customerByIndustry.length) * 100}%`,
                        backgroundColor: [
                          "oklch(0.55 0.19 260)",
                          "oklch(0.6 0.15 200)",
                          "oklch(0.65 0.18 280)",
                          "oklch(0.7 0.14 230)",
                          "oklch(0.5 0.12 240)",
                        ][index],
                      }}
                    />
                  </div>
                  <div className="w-6 text-sm text-right">{item.value}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Recent Records */}
      <div className="grid grid-cols-3 gap-6">
        {/* Recent Opportunities */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">最近销售机会</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>机会名称</TableHead>
                  <TableHead>阶段</TableHead>
                  <TableHead>金额</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentOpportunities.map((opp) => (
                  <TableRow key={opp.id}>
                    <TableCell className="font-medium truncate max-w-[150px]">
                      {opp.name}
                    </TableCell>
                    <TableCell>
                      <Badge variant={getOpportunityStatusColor(opp.status)}>
                        {opp.status}
                      </Badge>
                    </TableCell>
                    <TableCell>¥{(opp.amount / 10000).toFixed(0)}w</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Recent Follow-ups */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">最近跟进记录</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>客户</TableHead>
                  <TableHead>方式</TableHead>
                  <TableHead>跟进人</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentFollowups.map((f) => (
                  <TableRow key={f.id}>
                    <TableCell className="font-medium truncate max-w-[100px]">
                      {f.customerName}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{f.type}</Badge>
                    </TableCell>
                    <TableCell>{f.salespersonName}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Recent Contracts */}
        <Card>
          <CardHeader>
            <CardTitle className="text-base">最近合同</CardTitle>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>合同名称</TableHead>
                  <TableHead>状态</TableHead>
                  <TableHead>金额</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentContracts.map((c) => (
                  <TableRow key={c.id}>
                    <TableCell className="font-medium truncate max-w-[120px]">
                      {c.name}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{c.status}</Badge>
                    </TableCell>
                    <TableCell>¥{(c.amount / 10000).toFixed(0)}w</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
