"use client";

import { equipmentList } from "@/mock/equipment";
import { EquipmentTable } from "@/components/equipment/equipment-table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Plus, Search } from "lucide-react";
import Link from "next/link";

const statusTabs = ["全部", "运行", "停机", "故障", "维修中", "备用"];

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

export default function EquipmentListPage() {
  const data = equipmentList;

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">设备台账管理</h1>
            <p className="text-sm text-muted-foreground">
              管理设备全生命周期信息
            </p>
          </div>
          <Button asChild>
            <Link href="/equipment/new">
              <Plus className="mr-1.5 h-4 w-4" />
              新建设备
            </Link>
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6 space-y-6">
        <div className="flex items-center gap-4">
          <div className="relative flex-1 min-w-[200px] max-w-sm">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="搜索设备..." className="pl-9" />
          </div>
          <Select defaultValue="all">
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="状态筛选" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部状态</SelectItem>
              {statusTabs.slice(1).map((status) => (
                <SelectItem key={status} value={status}>
                  {status}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Select defaultValue="all">
            <SelectTrigger className="w-[140px]">
              <SelectValue placeholder="类型筛选" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">全部类型</SelectItem>
              <SelectItem value="数控插齿机">数控插齿机</SelectItem>
              <SelectItem value="数控滚齿机">数控滚齿机</SelectItem>
              <SelectItem value="数控铣齿机">数控铣齿机</SelectItem>
              <SelectItem value="齿条加工设备">齿条加工设备</SelectItem>
              <SelectItem value="刮齿机">刮齿机</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">设备总数</p>
                <div className="rounded-lg p-2 bg-blue-50">
                  <span className="text-blue-600 text-lg font-bold">{data.length}</span>
                </div>
              </div>
              <p className="mt-2 text-2xl font-bold">{data.length}</p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">运行中</p>
                <Badge variant="default">运行</Badge>
              </div>
              <p className="mt-2 text-2xl font-bold">
                {data.filter((e) => e.status === "运行").length}
              </p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">停机/备用</p>
                <Badge variant="secondary">停机</Badge>
              </div>
              <p className="mt-2 text-2xl font-bold">
                {data.filter((e) => e.status === "停机" || e.status === "备用").length}
              </p>
            </CardContent>
          </Card>
          <Card className="hover:shadow-md transition-shadow">
            <CardContent className="p-5">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-muted-foreground">故障/维修</p>
                <Badge variant="destructive">故障</Badge>
              </div>
              <p className="mt-2 text-2xl font-bold">
                {data.filter((e) => e.status === "故障" || e.status === "维修中").length}
              </p>
            </CardContent>
          </Card>
        </div>

        <EquipmentTable data={data} />
      </div>
    </div>
  );
}
