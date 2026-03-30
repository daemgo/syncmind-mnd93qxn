"use client";

import { use } from "react";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SparepartForm } from "@/components/spareparts/spareparts-form";
import { getSparepartById } from "@/mock/spareparts";

interface SparepartDetailPageProps {
  params: Promise<{
    id: string;
  }>;
  searchParams: Promise<{
    edit?: string;
  }>;
}

function stockStatusVariant(alert: boolean, currentStock: number, safeStock: number) {
  if (alert || currentStock < safeStock) {
    return "destructive" as const;
  }
  return "default" as const;
}

function stockStatusText(alert: boolean, currentStock: number, safeStock: number) {
  if (alert || currentStock < safeStock) {
    return "库存不足";
  }
  return "库存正常";
}

export default function SparepartDetailPage({
  params,
  searchParams,
}: SparepartDetailPageProps) {
  const { id } = use(params);
  const { edit } = use(searchParams);
  const sparepart = getSparepartById(id);

  if (!sparepart) {
    notFound();
  }

  const isEditing = edit === "true";

  if (isEditing) {
    return (
      <div className="min-h-screen bg-background">
        {/* Header */}
        <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
          <div className="container mx-auto px-6 py-4 flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href={`/spareparts/${id}`}>
                <ArrowLeft className="mr-1.5 h-4 w-4" />
                返回
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">编辑备件</h1>
              <p className="text-sm text-muted-foreground">
                编辑备件信息
              </p>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-6 py-6">
          <SparepartForm initialData={sparepart} mode="edit" />
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="sm" asChild>
              <Link href="/spareparts">
                <ArrowLeft className="mr-1.5 h-4 w-4" />
                返回
              </Link>
            </Button>
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">
                {sparepart.name}
              </h1>
              <p className="text-sm text-muted-foreground font-mono">
                {sparepart.code}
              </p>
            </div>
          </div>
          <Button asChild>
            <Link href={`/spareparts/${id}?edit=true`}>
              编辑
            </Link>
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6 space-y-6">
        {/* Basic Info */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-base">基本信息</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">备件编码</span>
                <span className="font-mono font-medium">{sparepart.code}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">备件名称</span>
                <span className="font-medium">{sparepart.name}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">规格型号</span>
                <span className="font-medium">{sparepart.model || "-"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">备件分类</span>
                <Badge variant="outline">{sparepart.category}</Badge>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">单位</span>
                <span className="font-medium">{sparepart.unit}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">存放位置</span>
                <span className="font-medium">{sparepart.location || "-"}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Stock Info */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-base">库存信息</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">当前库存</span>
                <span className="font-medium text-lg">{sparepart.currentStock}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">安全库存</span>
                <span className="font-medium">{sparepart.safeStock}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">库存状态</span>
                <Badge
                  variant={stockStatusVariant(
                    sparepart.alert,
                    sparepart.currentStock,
                    sparepart.safeStock
                  )}
                >
                  {stockStatusText(
                    sparepart.alert,
                    sparepart.currentStock,
                    sparepart.safeStock
                  )}
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Supplier Info */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-base">供应商信息</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">供应商</span>
                <span className="font-medium">{sparepart.supplier || "-"}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">参考价格</span>
                <span className="font-medium">
                  {sparepart.price ? `¥${sparepart.price.toFixed(2)}` : "-"}
                </span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Related Equipment */}
        {sparepart.equipment && sparepart.equipment.length > 0 && (
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-base">关联设备</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {sparepart.equipment.map((eq) => (
                  <Badge key={eq} variant="secondary">
                    {eq}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        )}

        {/* Remark */}
        {sparepart.remark && (
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle className="text-base">备注</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm whitespace-pre-wrap">{sparepart.remark}</p>
            </CardContent>
          </Card>
        )}

        {/* Metadata */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader>
            <CardTitle className="text-base">元数据</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-4">
            <div className="grid grid-cols-2 gap-x-8 gap-y-4">
              <div className="flex justify-between">
                <span className="text-muted-foreground">创建时间</span>
                <span className="text-sm">{sparepart.createdAt}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-muted-foreground">更新时间</span>
                <span className="text-sm">{sparepart.updatedAt}</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
