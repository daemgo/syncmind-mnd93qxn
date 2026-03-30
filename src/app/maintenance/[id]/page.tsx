"use client";

/**
 * 维护计划详情页
 */
import { ArrowLeft, Edit } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { getMaintenanceById } from "@/mock/maintenance";
import { getMaintenanceStatusVariant } from "@/types/maintenance";

interface MaintenanceDetailPageProps {
  params: Promise<{ id: string }>;
}

export default async function MaintenanceDetailPage({ params }: MaintenanceDetailPageProps) {
  const { id } = await params;
  const plan = getMaintenanceById(id);

  if (!plan) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/maintenance">
                <ArrowLeft className="mr-1.5 h-4 w-4" />
                返回
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">{plan.name}</h1>
              <p className="text-sm text-muted-foreground">{plan.code}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <Badge variant={getMaintenanceStatusVariant(plan.status)} className="text-sm">
              {plan.status}
            </Badge>
            <Button>
              <Edit className="mr-1.5 h-4 w-4" />
              编辑
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6 space-y-6">
        {/* Basic Info Card */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>计划信息</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">计划编码</span>
                <span className="font-medium font-mono">{plan.code}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">计划名称</span>
                <span className="font-medium">{plan.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">关联设备</span>
                <span className="font-medium">{plan.equipment.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">维护类型</span>
                <span className="font-medium">{plan.maintenanceType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">触发条件</span>
                <span className="font-medium">{plan.triggerType}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">触发周期</span>
                <span className="font-medium">{plan.cycle || "-"}</span>
              </div>
              {plan.runHourThreshold && (
                <div className="flex justify-between">
                  <span className="text-muted-foreground">运行时间阈值</span>
                  <span className="font-medium">{plan.runHourThreshold} 小时</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-muted-foreground">预计工时</span>
                <span className="font-medium">
                  {plan.estimatedHours ? `${plan.estimatedHours} 小时` : "-"}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Schedule Card */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>计划时间</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">计划开始</span>
                <span className="font-medium">{plan.planStartDate || "-"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">计划结束</span>
                <span className="font-medium">{plan.planEndDate || "-"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">实际开始</span>
                <span className="font-medium">{plan.actualStartDate || "-"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">实际结束</span>
                <span className="font-medium">{plan.actualEndDate || "-"}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Personnel Card */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>执行人员</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">维护负责人</span>
                <span className="font-medium">{plan.owner || "-"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">执行人</span>
                <span className="font-medium">{plan.assignee || "-"}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Maintenance Content Card */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle>维护内容</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap">{plan.content}</p>
          </CardContent>
        </Card>

        {/* Spareparts Card */}
        {plan.spareparts && plan.spareparts.length > 0 && (
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle>所需备件</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {plan.spareparts.map((sp, index) => (
                  <div
                    key={sp.id}
                    className="flex items-center justify-between py-2"
                  >
                    <span className="font-medium">
                      {sp.name}
                      {sp.quantity && <span className="text-muted-foreground ml-2">×{sp.quantity}</span>}
                    </span>
                    <span className="font-mono text-sm text-muted-foreground">{sp.code}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Remark Card */}
        {plan.remark && (
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle>备注</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap text-muted-foreground">{plan.remark}</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
