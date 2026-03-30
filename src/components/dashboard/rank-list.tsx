"use client";

import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { RankItem, MaintenancePlan } from "@/types/dashboard";

interface RankListProps {
  items: RankItem[];
  title?: string;
  unit?: string;
}

export function RankList({ items, title = "排行榜", unit = "" }: RankListProps) {
  const getRankColor = (rank: number) => {
    if (rank === 1) return "text-amber-400";
    if (rank === 2) return "text-slate-300";
    if (rank === 3) return "text-amber-600";
    return "text-slate-400";
  };

  const getRankBg = (rank: number) => {
    if (rank === 1) return "bg-amber-500/20 border-amber-500/50";
    if (rank === 2) return "bg-slate-400/20 border-slate-400/50";
    if (rank === 3) return "bg-amber-600/20 border-amber-600/50";
    return "bg-slate-700/30 border-slate-600/50";
  };

  return (
    <Card className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-medium text-slate-200">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {items.map((item) => (
            <div
              key={item.rank}
              className={`flex items-center gap-3 p-2.5 rounded-lg border ${getRankBg(item.rank)} transition-all hover:scale-[1.02] cursor-pointer`}
            >
              <div className={`w-7 h-7 rounded-full flex items-center justify-center font-bold text-sm ${getRankBg(item.rank)} ${getRankColor(item.rank)}`}>
                {item.rank}
              </div>
              <div className="flex-1 min-w-0">
                <div className="text-sm font-medium text-slate-200 truncate">
                  {item.equipmentName}
                </div>
                <div className="text-xs text-slate-500">{item.equipmentCode}</div>
              </div>
              <div className="text-right">
                <div className={`text-lg font-bold ${getRankColor(item.rank)}`}>
                  {item.value}
                  <span className="text-xs ml-1 text-slate-400">{unit || item.unit}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

interface MaintenanceProgressListProps {
  plans: MaintenancePlan[];
  title?: string;
}

export function MaintenanceProgressList({ plans, title = "维护计划进度" }: MaintenanceProgressListProps) {
  const getStatusColor = (status: string) => {
    if (status === "已完成") return "bg-emerald-500";
    if (status === "执行中") return "bg-blue-500";
    if (status === "已延期") return "bg-red-500";
    return "bg-slate-500";
  };

  const getStatusTextColor = (status: string) => {
    if (status === "已完成") return "text-emerald-400";
    if (status === "执行中") return "text-blue-400";
    if (status === "已延期") return "text-red-400";
    return "text-slate-400";
  };

  return (
    <Card className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-medium text-slate-200">{title}</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {plans.map((plan) => (
            <div
              key={plan.id}
              className="p-3 rounded-lg bg-slate-700/30 border border-slate-600/50 transition-all hover:bg-slate-700/50 cursor-pointer"
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex-1 min-w-0">
                  <div className="text-sm font-medium text-slate-200 truncate">{plan.name}</div>
                  <div className="text-xs text-slate-500 mt-0.5">{plan.equipmentName}</div>
                </div>
                <div className={`text-xs font-medium ${getStatusTextColor(plan.status)}`}>
                  {plan.status}
                </div>
              </div>
              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">进度</span>
                  <span className="text-slate-300 font-medium">{plan.progress}%</span>
                </div>
                <div className="h-2 bg-slate-600 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${getStatusColor(plan.status)} transition-all duration-500`}
                    style={{ width: `${plan.progress}%` }}
                  />
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-500">计划完成</span>
                  <span className="text-slate-400">{plan.planEndDate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}
