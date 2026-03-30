"use client";

import { ArrowUp, ArrowDown, LucideIcon } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

interface StatsCardProps {
  title: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down";
  icon: LucideIcon;
  iconClassName?: string;
  bgClassName?: string;
}

export function StatsCard({
  title,
  value,
  change,
  trend,
  icon: Icon,
  iconClassName = "text-emerald-600",
  bgClassName = "bg-emerald-50",
}: StatsCardProps) {
  return (
    <Card className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all">
      <CardContent className="p-5">
        <div className="flex items-center justify-between">
          <p className="text-sm font-medium text-slate-400">{title}</p>
          <div className={`${bgClassName} ${iconClassName} rounded-lg p-2.5`}>
            <Icon className="h-5 w-5" />
          </div>
        </div>
        <p className="mt-3 text-3xl font-bold text-white">{value}</p>
        {change && (
          <div className="mt-2 flex items-center gap-1 text-sm">
            {trend === "up" ? (
              <ArrowUp className="h-4 w-4 text-emerald-500" />
            ) : (
              <ArrowDown className="h-4 w-4 text-red-500" />
            )}
            <span className={trend === "up" ? "text-emerald-500" : "text-red-500"}>
              {change}
            </span>
            <span className="text-slate-500">较上月</span>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

// Equipment summary card with multiple stats
interface EquipmentSummaryCardProps {
  total: number;
  running: number;
  stopped: number;
  fault: number;
  maintenance: number;
}

export function EquipmentSummaryCard({
  total,
  running,
  stopped,
  fault,
  maintenance,
}: EquipmentSummaryCardProps) {
  return (
    <Card className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all">
      <CardContent className="p-5">
        <div className="flex items-center justify-between mb-4">
          <p className="text-sm font-medium text-slate-400">设备总览</p>
          <span className="text-2xl font-bold text-white">{total}</span>
        </div>
        <div className="grid grid-cols-4 gap-3">
          <div className="text-center">
            <div className="text-lg font-semibold text-emerald-400">{running}</div>
            <div className="text-xs text-slate-500">运行</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-slate-400">{stopped}</div>
            <div className="text-xs text-slate-500">停机</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-red-400">{fault}</div>
            <div className="text-xs text-slate-500">故障</div>
          </div>
          <div className="text-center">
            <div className="text-lg font-semibold text-amber-400">{maintenance}</div>
            <div className="text-xs text-slate-500">维修</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// OEE Gauge card
interface OEEGaugeCardProps {
  value: number;
  availability: number;
  performance: number;
  quality: number;
}

export function OEEGaugeCard({ value, availability, performance, quality }: OEEGaugeCardProps) {
  // Calculate stroke dash for circular gauge
  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  return (
    <Card className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all">
      <CardContent className="p-5">
        <p className="text-sm font-medium text-slate-400 mb-3">综合OEE</p>
        <div className="flex items-center justify-center">
          <div className="relative">
            <svg className="w-44 h-44 transform -rotate-90">
              {/* Background circle */}
              <circle
                cx="88"
                cy="88"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="12"
                className="text-slate-700"
              />
              {/* Progress circle */}
              <circle
                cx="88"
                cy="88"
                r={radius}
                fill="none"
                stroke="currentColor"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="text-emerald-500 transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-4xl font-bold text-white">{value}%</span>
              <span className="text-xs text-slate-500">设备综合效率</span>
            </div>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-2 mt-4 text-center">
          <div>
            <div className="text-sm font-semibold text-slate-300">{availability}%</div>
            <div className="text-xs text-slate-500">可用率</div>
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-300">{performance}%</div>
            <div className="text-xs text-slate-500">性能率</div>
          </div>
          <div>
            <div className="text-sm font-semibold text-slate-300">{quality}%</div>
            <div className="text-xs text-slate-500">质量率</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

// Maintenance rate progress card
interface MaintenanceRateCardProps {
  rate: number;
}

export function MaintenanceRateCard({ rate }: MaintenanceRateCardProps) {
  return (
    <Card className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all">
      <CardContent className="p-5">
        <p className="text-sm font-medium text-slate-400 mb-3">维护计划执行率</p>
        <div className="flex items-center justify-center">
          <div className="relative w-36 h-36">
            <svg className="w-full h-full transform -rotate-90">
              <circle
                cx="72"
                cy="72"
                r="62"
                fill="none"
                stroke="currentColor"
                strokeWidth="14"
                className="text-slate-700"
              />
              <circle
                cx="72"
                cy="72"
                r="62"
                fill="none"
                stroke="currentColor"
                strokeWidth="14"
                strokeLinecap="round"
                strokeDasharray={2 * Math.PI * 62}
                strokeDashoffset={2 * Math.PI * 62 * (1 - rate / 100)}
                className="text-blue-500 transition-all duration-1000"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className="text-3xl font-bold text-white">{rate}%</span>
              <span className="text-xs text-slate-500">执行率</span>
            </div>
          </div>
        </div>
        <div className="mt-3 text-center text-xs text-slate-500">
          本月计划 24 项，已完成 20 项
        </div>
      </CardContent>
    </Card>
  );
}
