"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import { Button } from "@/components/ui/button";
import { SparepartForm } from "@/components/spareparts/spareparts-form";

export default function NewSparepartPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center gap-4">
          <Button variant="ghost" size="sm" asChild>
            <Link href="/spareparts">
              <ArrowLeft className="mr-1.5 h-4 w-4" />
              返回
            </Link>
          </Button>
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">新建备件</h1>
            <p className="text-sm text-muted-foreground">
              添加新的备品备件到库存
            </p>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6">
        <SparepartForm mode="create" />
      </div>
    </div>
  );
}
