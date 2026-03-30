"use client";

import { use } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { getWorkOrderById } from "@/mock/workorder";
import { WORK_ORDER_STATUS_OPTIONS } from "@/types/workorder";
import { ArrowLeft, Edit } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";

interface WorkOrderDetailPageProps {
  params: Promise<{ id: string }>;
}

function statusVariant(status: string) {
  switch (status) {
    case "已完成":
      return "default";
    case "执行中":
    case "已派工":
      return "secondary";
    case "待派工":
    case "待验收":
      return "outline";
    case "已取消":
      return "destructive";
    default:
      return "outline";
  }
}

function priorityVariant(priority: string) {
  switch (priority) {
    case "紧急":
      return "destructive";
    case "高":
      return "secondary";
    case "中":
      return "outline";
    case "低":
      return "secondary";
    default:
      return "outline";
  }
}

export default function WorkOrderDetailPage({ params }: WorkOrderDetailPageProps) {
  const { id } = use(params);
  const workOrder = getWorkOrderById(id);

  if (!workOrder) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/workorder">
                <ArrowLeft className="mr-1.5 h-4 w-4" />
                返回
              </Link>
            </Button>
            <div className="flex-1">
              <h1 className="text-2xl font-semibold tracking-tight">工单详情</h1>
              <p className="text-sm text-muted-foreground">{workOrder.code}</p>
            </div>
            <Button asChild>
              <Link href={`/workorder/${workOrder.id}/edit`}>
                <Edit className="mr-1.5 h-4 w-4" />
                编辑
              </Link>
            </Button>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6 space-y-6">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-base font-medium">基本信息</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">工单编号</p>
                <p className="font-medium font-mono">{workOrder.code}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">工单类型</p>
                <p className="font-medium">{workOrder.orderType}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">关联设备</p>
                <p className="font-medium">{workOrder.equipment.name}</p>
                <p className="text-xs text-muted-foreground">{workOrder.equipment.code}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">故障类型</p>
                <p className="font-medium">{workOrder.faultType || "-"}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">故障位置</p>
                <p className="font-medium">{workOrder.faultLocation || "-"}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">优先级</p>
                <Badge variant={priorityVariant(workOrder.priority)}>{workOrder.priority}</Badge>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">工单状态</p>
                <Badge variant={statusVariant(workOrder.status)}>{workOrder.status}</Badge>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">报修时间</p>
                <p className="font-medium">
                  {workOrder.reportTime
                    ? new Date(workOrder.reportTime).toLocaleString("zh-CN")
                    : "-"}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">报修人</p>
                <p className="font-medium">{workOrder.reporter?.name || "-"}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-base font-medium">故障描述</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="whitespace-pre-wrap">{workOrder.faultDescription}</p>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-base font-medium">派工信息</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">派工人</p>
                <p className="font-medium">{workOrder.dispatcher?.name || "-"}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">派工时间</p>
                <p className="font-medium">
                  {workOrder.dispatchTime
                    ? new Date(workOrder.dispatchTime).toLocaleString("zh-CN")
                    : "-"}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">维修人</p>
                <p className="font-medium">
                  {workOrder.assignee?.map((u) => u.name).join(", ") || "-"}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">开始时间</p>
                <p className="font-medium">
                  {workOrder.startTime
                    ? new Date(workOrder.startTime).toLocaleString("zh-CN")
                    : "-"}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">结束时间</p>
                <p className="font-medium">
                  {workOrder.endTime
                    ? new Date(workOrder.endTime).toLocaleString("zh-CN")
                    : "-"}
                </p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">实际工时</p>
                <p className="font-medium">
                  {workOrder.actualHours ? `${workOrder.actualHours} 小时` : "-"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-base font-medium">处理记录</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1 col-span-2">
                <p className="text-sm text-muted-foreground">故障原因</p>
                <p className="font-medium whitespace-pre-wrap">
                  {workOrder.rootCause || "-"}
                </p>
              </div>
              <div className="space-y-1 col-span-2">
                <p className="text-sm text-muted-foreground">处理措施</p>
                <p className="font-medium whitespace-pre-wrap">
                  {workOrder.solution || "-"}
                </p>
              </div>
              {workOrder.usedSpareparts && workOrder.usedSpareparts.length > 0 && (
                <div className="space-y-1 col-span-2">
                  <p className="text-sm text-muted-foreground">使用备件</p>
                  <div className="space-y-2">
                    {workOrder.usedSpareparts.map((sp) => (
                      <div key={sp.id} className="flex items-center gap-2">
                        <Badge variant="outline">{sp.code}</Badge>
                        <span className="font-medium">{sp.name}</span>
                        <span className="text-muted-foreground">x{sp.quantity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-base font-medium">验收信息</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">验收人</p>
                <p className="font-medium">{workOrder.acceptor?.name || "-"}</p>
              </div>
              <div className="space-y-1">
                <p className="text-sm text-muted-foreground">验收时间</p>
                <p className="font-medium">
                  {workOrder.acceptTime
                    ? new Date(workOrder.acceptTime).toLocaleString("zh-CN")
                    : "-"}
                </p>
              </div>
              <div className="space-y-1 col-span-2">
                <p className="text-sm text-muted-foreground">验收意见</p>
                <p className="font-medium whitespace-pre-wrap">
                  {workOrder.acceptComment || "-"}
                </p>
              </div>
            </div>
          </CardContent>
        </Card>

        {workOrder.remark && (
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-base font-medium">备注</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-wrap">{workOrder.remark}</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
