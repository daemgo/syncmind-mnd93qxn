"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { opportunities } from "@/lib/mock/data";
import { OPPORTUNITY_STAGE } from "@/lib/dict";
import { TrendingDown } from "lucide-react";

export default function FunnelPage() {
  // Calculate funnel data
  const stageData = OPPORTUNITY_STAGE.filter(
    (stage) => !["已成交", "已失败"].includes(stage.value)
  ).map((stage) => {
    const count = opportunities.filter((o) => o.status === stage.value).length;
    const amount = opportunities
      .filter((o) => o.status === stage.value)
      .reduce((sum, o) => sum + o.amount, 0);
    return {
      stage: stage.label,
      value: stage.value,
      probability: stage.probability,
      count,
      amount,
    };
  });

  const totalCount = stageData.reduce((sum, d) => sum + d.count, 0);
  const totalAmount = stageData.reduce((sum, d) => sum + d.amount, 0);

  // Calculate conversion rates
  const conversionRates = stageData.map((stage, index) => {
    if (index === 0) return { from: stage.stage, to: "", rate: 100 };
    const prevCount = stageData[index - 1].count;
    const rate = prevCount > 0 ? Math.round((stage.count / prevCount) * 100) : 0;
    return { from: stageData[index - 1].stage, to: stage.stage, rate };
  });

  // Max values for bar width calculation
  const maxCount = Math.max(...stageData.map((d) => d.count), 1);
  const maxAmount = Math.max(...stageData.map((d) => d.amount), 1);

  return (
    <div className="p-6 space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">销售漏斗</h1>
        <p className="text-sm text-muted-foreground">商机阶段分布与转化分析</p>
      </div>

      {/* Stats Summary */}
      <div className="grid grid-cols-3 gap-6">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">商机总数</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{totalCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">商机总金额</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              ¥{totalAmount.toLocaleString()}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">平均赢单概率</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {totalCount > 0
                ? Math.round(
                    stageData.reduce(
                      (sum, d) => sum + d.probability * d.count,
                      0
                    ) / totalCount
                  )
                : 0}
              %
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Funnel Chart */}
      <Card>
        <CardHeader>
          <CardTitle>商机漏斗</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {stageData.map((stage, index) => {
              const countWidth = (stage.count / maxCount) * 100;
              const amountWidth = (stage.amount / maxAmount) * 100;
              const countPercent = totalCount > 0
                ? Math.round((stage.count / totalCount) * 100)
                : 0;
              const amountPercent = totalAmount > 0
                ? Math.round((stage.amount / totalAmount) * 100)
                : 0;

              return (
                <div key={stage.value} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Badge variant="outline">{stage.probability}%</Badge>
                      <span className="font-medium">{stage.stage}</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {stage.count} 个 / ¥{(stage.amount / 10000).toFixed(0)}万
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-20 text-xs text-muted-foreground">
                      数量
                    </div>
                    <div className="flex-1 h-8 bg-muted rounded-md relative overflow-hidden">
                      <div
                        className="h-full bg-blue-500 rounded-md transition-all"
                        style={{ width: `${Math.max(countWidth, 5)}%` }}
                      />
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-medium">
                        {countPercent}%
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-20 text-xs text-muted-foreground">
                      金额
                    </div>
                    <div className="flex-1 h-6 bg-muted rounded-md relative overflow-hidden">
                      <div
                        className="h-full bg-emerald-500 rounded-md transition-all"
                        style={{ width: `${Math.max(amountWidth, 5)}%` }}
                      />
                      <span className="absolute right-2 top-1/2 -translate-y-1/2 text-xs font-medium">
                        {amountPercent}%
                      </span>
                    </div>
                  </div>
                  {index < stageData.length - 1 && (
                    <div className="flex items-center gap-2 py-2 text-sm text-muted-foreground">
                      <TrendingDown className="h-4 w-4" />
                      <span>
                        转化至下一步:{" "}
                        <span className="font-medium text-foreground">
                          {conversionRates[index + 1]?.rate}%
                        </span>
                      </span>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Stage Details Table */}
      <Card>
        <CardHeader>
          <CardTitle>阶段明细</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4 font-medium">阶段名称</th>
                  <th className="text-right py-3 px-4 font-medium">商机数量</th>
                  <th className="text-right py-3 px-4 font-medium">商机金额</th>
                  <th className="text-right py-3 px-4 font-medium">数量占比</th>
                  <th className="text-right py-3 px-4 font-medium">金额占比</th>
                  <th className="text-right py-3 px-4 font-medium">赢单概率</th>
                  <th className="text-right py-3 px-4 font-medium">转化率</th>
                </tr>
              </thead>
              <tbody>
                {stageData.map((stage, index) => (
                  <tr key={stage.value} className="border-b">
                    <td className="py-3 px-4 font-medium">{stage.stage}</td>
                    <td className="text-right py-3 px-4">{stage.count}</td>
                    <td className="text-right py-3 px-4">
                      ¥{stage.amount.toLocaleString()}
                    </td>
                    <td className="text-right py-3 px-4">
                      {totalCount > 0
                        ? Math.round((stage.count / totalCount) * 100)
                        : 0}
                      %
                    </td>
                    <td className="text-right py-3 px-4">
                      {totalAmount > 0
                        ? Math.round((stage.amount / totalAmount) * 100)
                        : 0}
                      %
                    </td>
                    <td className="text-right py-3 px-4">
                      {stage.probability}%
                    </td>
                    <td className="text-right py-3 px-4">
                      {index === 0
                        ? "-"
                        : `${conversionRates[index]?.rate || 0}%`}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
