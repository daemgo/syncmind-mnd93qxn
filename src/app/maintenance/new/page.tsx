"use client";

/**
 * 新建维护计划页
 */
import { ArrowLeft } from "lucide-react";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { MaintenanceForm, MaintenanceFormData } from "@/components/maintenance/maintenance-form";

export default function NewMaintenancePage() {
  const handleSubmit = (data: MaintenanceFormData) => {
    console.log("新建维护计划:", data);
    alert("新建维护计划功能演示，实际应跳转到列表页");
  };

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
              <h1 className="text-2xl font-semibold tracking-tight">新建维护计划</h1>
              <p className="text-sm text-muted-foreground">创建新的预防性维护计划</p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6">
        <div className="max-w-4xl">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle>基本信息</CardTitle>
            </CardHeader>
            <CardContent>
              <MaintenanceForm onSubmit={handleSubmit} />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
