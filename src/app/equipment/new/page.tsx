"use client";

import { EquipmentForm } from "@/components/equipment/equipment-form";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ArrowLeft } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function NewEquipmentPage() {
  const router = useRouter();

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
              <h1 className="text-2xl font-semibold tracking-tight">新建设备</h1>
              <p className="text-sm text-muted-foreground">
                创建设备档案信息
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6">
        <div className="max-w-3xl">
          <Card className="hover:shadow-md transition-shadow">
            <CardHeader>
              <CardTitle>设备信息</CardTitle>
            </CardHeader>
            <CardContent>
              <EquipmentForm
                onSubmit={(data) => {
                  console.log("Submit:", data);
                  router.push("/equipment");
                }}
              />
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
