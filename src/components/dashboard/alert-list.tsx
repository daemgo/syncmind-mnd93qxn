"use client";

import { AlertTriangle, AlertCircle, ChevronRight, Clock } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import type { FaultWarning, WorkOrder } from "@/types/dashboard";

interface AlertListProps {
  alerts: FaultWarning[];
  title?: string;
}

// Priority color mapping
const priorityColors: Record<string, { bg: string; text: string }> = {
  "紧急": { bg: "bg-red-500/20", text: "text-red-400" },
  "高": { bg: "bg-amber-500/20", text: "text-amber-400" },
  "中": { bg: "bg-blue-500/20", text: "text-blue-400" },
  "低": { bg: "bg-slate-500/20", text: "text-slate-400" },
};

export function AlertList({ alerts, title = "故障预警" }: AlertListProps) {
  return (
    <Card className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-medium text-slate-200 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-amber-500" />
          {title}
          {alerts.filter((a) => a.severity === "critical").length > 0 && (
            <Badge variant="destructive" className="ml-auto animate-pulse">
              {alerts.filter((a) => a.severity === "critical").length} 紧急
            </Badge>
          )}
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {alerts.map((alert, index) => (
            <div
              key={alert.id}
              className={`relative p-3 rounded-lg border transition-all cursor-pointer hover:bg-slate-700/30 ${
                alert.severity === "critical"
                  ? "bg-red-500/10 border-red-500/30 animate-pulse-subtle"
                  : "bg-slate-700/30 border-slate-600/50"
              }`}
              style={alert.severity === "critical" ? { animation: "pulse 2s infinite" } : undefined}
            >
              <div className="flex items-start gap-3">
                <div className={`mt-0.5 ${alert.severity === "critical" ? "text-red-500" : "text-amber-500"}`}>
                  {alert.severity === "critical" ? (
                    <AlertCircle className="h-5 w-5" />
                  ) : (
                    <AlertTriangle className="h-5 w-5" />
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className={`text-sm font-medium ${alert.severity === "critical" ? "text-red-400" : "text-slate-200"}`}>
                      {alert.equipmentName}
                    </span>
                    <ChevronRight className="h-4 w-4 text-slate-500 flex-shrink-0" />
                  </div>
                  <p className="text-xs text-slate-400 mt-1 truncate">{alert.message}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <Badge
                      variant="outline"
                      className={`text-xs ${alert.severity === "critical" ? "border-red-500/50 text-red-400" : "border-amber-500/50 text-amber-400"}`}
                    >
                      {alert.faultType}
                    </Badge>
                    <span className="text-xs text-slate-500 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      {alert.time}
                    </span>
                  </div>
                </div>
              </div>
              {/* Critical alert left border accent */}
              {alert.severity === "critical" && (
                <div className="absolute left-0 top-0 bottom-0 w-1 bg-red-500 rounded-l-lg" />
              )}
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
}

interface WorkOrderListProps {
  workOrders: WorkOrder[];
  title?: string;
}

export function WorkOrderList({ workOrders, title = "待处理工单" }: WorkOrderListProps) {
  return (
    <Card className="bg-slate-800/50 border-slate-700 hover:border-slate-600 transition-all h-full">
      <CardHeader className="pb-3">
        <CardTitle className="text-base font-medium text-slate-200 flex items-center gap-2">
          <AlertTriangle className="h-5 w-5 text-blue-500" />
          {title}
          <Badge variant="secondary" className="ml-auto bg-blue-500/20 text-blue-400">
            {workOrders.length} 项
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {workOrders.map((wo) => {
            const colors = priorityColors[wo.priority] || priorityColors["中"];
            return (
              <div
                key={wo.id}
                className="p-3 rounded-lg bg-slate-700/30 border border-slate-600/50 transition-all cursor-pointer hover:bg-slate-700/50"
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium text-slate-200 truncate">{wo.equipmentName}</span>
                      <Badge
                        variant="outline"
                        className={`text-xs ${colors.bg} ${colors.text} border-0`}
                      >
                        {wo.priority}
                      </Badge>
                    </div>
                    <p className="text-xs text-slate-400 mt-1">{wo.faultType}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="text-xs text-slate-500">{wo.code}</span>
                      <span className="text-xs text-slate-500">|</span>
                      <span className="text-xs text-slate-500">{wo.reportTime}</span>
                    </div>
                  </div>
                  <ChevronRight className="h-4 w-4 text-slate-500 flex-shrink-0 mt-1" />
                </div>
                {/* Status indicator bar */}
                <div className="mt-2 flex items-center gap-2">
                  <div className="flex-1 h-1 bg-slate-600 rounded-full overflow-hidden">
                    <div
                      className={`h-full ${
                        wo.status === "已完成"
                          ? "bg-emerald-500"
                          : wo.status === "执行中"
                            ? "bg-blue-500"
                            : wo.status === "已派工"
                              ? "bg-amber-500"
                              : "bg-slate-500"
                      }`}
                      style={{
                        width:
                          wo.status === "已完成"
                            ? "100%"
                            : wo.status === "执行中"
                              ? "60%"
                              : wo.status === "已派工"
                                ? "30%"
                                : "10%",
                      }}
                    />
                  </div>
                  <span className="text-xs text-slate-500">{wo.status}</span>
                </div>
              </div>
            );
          })}
        </div>
      </CardContent>
    </Card>
  );
}
