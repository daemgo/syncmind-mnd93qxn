"use client";

import { useRouter } from "next/navigation";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { WorkOrderForm } from "@/components/workorder/workorder-form";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

export default function NewWorkOrderPage() {
  const router = useRouter();

  const handleSubmit = (data: Record<string, unknown>) => {
    console.log("新建工单:", data);
    router.push("/workorder");
  };

  const handleCancel = () => {
    router.push("/workorder");
  };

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
            <div>
              <h1 className="text-2xl font-semibold tracking-tight">新建工单</h1>
              <p className="text-sm text-muted-foreground">创建新的维修工单</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6">
        <Card className="hover:shadow-md transition-shadow max-w-3xl">
          <CardHeader>
            <CardTitle className="text-base font-medium">工单信息</CardTitle>
          </CardHeader>
          <CardContent>
            <WorkOrderForm
              onSubmit={handleSubmit}
              onCancel={handleCancel}
              initialData={{
                orderType: "故障报修",
                priority: "中",
                status: "待派工",
                reportTime: new Date().toISOString().slice(0, 16),
              }}
            />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
