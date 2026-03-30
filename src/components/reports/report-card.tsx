"use client";

import Link from "next/link";
import { Activity, AlertTriangle, Wrench, Package, ClipboardList, ArrowUp, ArrowDown, Minus } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { ReportType } from "@/types/reports";

const iconMap = {
  Activity: Activity,
  AlertTriangle: AlertTriangle,
  Wrench: Wrench,
  Package: Package,
  ClipboardList: ClipboardList,
};

interface ReportCardProps {
  report: ReportType;
}

export function ReportCard({ report }: ReportCardProps) {
  const Icon = iconMap[report.icon as keyof typeof iconMap] || Activity;

  return (
    <Link href={`/reports/${report.id}`}>
      <Card className="hover:shadow-md transition-shadow cursor-pointer h-full">
        <CardContent className="p-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="bg-blue-50 rounded-lg p-2.5">
                <Icon className="h-5 w-5 text-blue-600" />
              </div>
              <div>
                <h3 className="font-medium text-base">{report.name}</h3>
                <p className="text-xs text-muted-foreground mt-0.5 line-clamp-1">
                  {report.description}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-4 grid grid-cols-2 gap-3">
            {report.metrics.slice(0, 4).map((metric, index) => (
              <div key={index} className="bg-muted/30 rounded-lg p-2.5">
                <p className="text-xs text-muted-foreground">{metric.label}</p>
                <div className="flex items-center gap-1.5 mt-1">
                  <span className="text-lg font-semibold">
                    {typeof metric.value === "number"
                      ? metric.value.toLocaleString()
                      : metric.value}
                    {metric.unit && metric.unit !== "%" && metric.unit !== "元" && (
                      <span className="text-xs text-muted-foreground ml-0.5">
                        {metric.unit}
                      </span>
                    )}
                  </span>
                  {metric.trend && metric.change && (
                    <span
                      className={`flex items-center text-xs ${
                        metric.trend === "up"
                          ? "text-emerald-600"
                          : metric.trend === "down"
                          ? "text-red-500"
                          : "text-muted-foreground"
                      }`}
                    >
                      {metric.trend === "up" ? (
                        <ArrowUp className="h-3 w-3" />
                      ) : metric.trend === "down" ? (
                        <ArrowDown className="h-3 w-3" />
                      ) : (
                        <Minus className="h-3 w-3" />
                      )}
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-3 pt-3 border-t flex items-center justify-between text-xs text-muted-foreground">
            <span>查看详情</span>
            <span className="text-primary">→</span>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
