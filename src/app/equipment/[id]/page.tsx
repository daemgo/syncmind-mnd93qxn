"use client";

import { equipmentList } from "@/mock/equipment";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { ArrowLeft, Edit } from "lucide-react";
import Link from "next/link";
import { notFound, useParams } from "next/navigation";

function statusVariant(status: string): "default" | "secondary" | "destructive" | "outline" {
  switch (status) {
    case "运行":
      return "default";
    case "停机":
      return "secondary";
    case "故障":
      return "destructive";
    case "维修中":
      return "secondary";
    case "备用":
      return "outline";
    default:
      return "outline";
  }
}

export default function EquipmentDetailPage() {
  const params = useParams();
  const id = params.id as string;
  const equipment = equipmentList.find((e) => e.id === id);

  if (!equipment) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/equipment">
                <ArrowLeft className="h-4 w-4" />
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">{equipment.name}</h1>
              <p className="text-sm text-muted-foreground">
                {equipment.code}
              </p>
            </div>
          </div>
          <Button asChild>
            <Link href={`/equipment/${id}?edit=true`}>
              <Edit className="mr-1.5 h-4 w-4" />
              编辑
            </Link>
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6 space-y-6">
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 space-y-6">
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle>基础信息</CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-sm text-muted-foreground">设备编码</dt>
                    <dd className="font-medium font-mono">{equipment.code}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">设备名称</dt>
                    <dd className="font-medium">{equipment.name}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">设备类型</dt>
                    <dd className="font-medium">{equipment.type}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">规格型号</dt>
                    <dd className="font-medium">{equipment.model || "-"}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">制造商</dt>
                    <dd className="font-medium">{equipment.manufacturer || "-"}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">出厂日期</dt>
                    <dd className="font-medium">{equipment.manufactureDate || "-"}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">安装位置</dt>
                    <dd className="font-medium">{equipment.location || "-"}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">关联产线</dt>
                    <dd className="font-medium">{equipment.productionLine || "-"}</dd>
                  </div>
                </dl>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle>技术参数</CardTitle>
              </CardHeader>
              <CardContent>
                <dl className="grid grid-cols-2 gap-4">
                  <div>
                    <dt className="text-sm text-muted-foreground">西门子系统型号</dt>
                    <dd className="font-medium">{equipment.siemensModel || "-"}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">设计产能</dt>
                    <dd className="font-medium">
                      {equipment.designedCapacity ? `${equipment.designedCapacity} 件/小时` : "-"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">累计运行时间</dt>
                    <dd className="font-medium">
                      {equipment.totalRunHours ? `${equipment.totalRunHours.toLocaleString()} 小时` : "-"}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-sm text-muted-foreground">维护责任人</dt>
                    <dd className="font-medium">{equipment.maintenanceOwner || "-"}</dd>
                  </div>
                </dl>

                {Object.keys(equipment.specs).length > 0 && (
                  <>
                    <Separator className="my-4" />
                    <h4 className="text-sm font-medium mb-3">规格详情</h4>
                    <dl className="grid grid-cols-2 gap-3">
                      {Object.entries(equipment.specs).map(([key, value]) => (
                        <div key={key}>
                          <dt className="text-xs text-muted-foreground">{key}</dt>
                          <dd className="font-medium text-sm">{value}</dd>
                        </div>
                      ))}
                    </dl>
                  </>
                )}

                {equipment.remark && (
                  <>
                    <Separator className="my-4" />
                    <h4 className="text-sm font-medium mb-2">备注</h4>
                    <p className="text-sm text-muted-foreground">{equipment.remark}</p>
                  </>
                )}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle>设备状态</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">当前状态</span>
                  <Badge variant={statusVariant(equipment.status)}>
                    {equipment.status}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">购置日期</span>
                  <span className="font-medium">{equipment.purchaseDate || "-"}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-muted-foreground">投入运行日期</span>
                  <span className="font-medium">{equipment.startupDate || "-"}</span>
                </div>
              </CardContent>
            </Card>

            <Card className="hover:shadow-md transition-shadow">
              <CardHeader>
                <CardTitle>快捷操作</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button variant="outline" className="w-full justify-start">
                  查看维护历史
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  创建维修工单
                </Button>
                <Button variant="outline" className="w-full justify-start">
                  添加维护记录
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
