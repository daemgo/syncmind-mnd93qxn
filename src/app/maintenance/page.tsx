"use client";

/**
 * 维护计划列表页
 */
import { Plus, Search, SlidersHorizontal } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { MaintenanceTable } from "@/components/maintenance/maintenance-table";
import { mockMaintenancePlans } from "@/mock/maintenance";

const statusTabs = ["全部", "待执行", "执行中", "已完成", "已延期"];

export default function MaintenanceListPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Sticky Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">预防性维护</h1>
            <p className="text-sm text-muted-foreground">管理设备维护计划，跟踪执行状态</p>
          </div>
          <Button>
            <Plus className="mr-1.5 h-4 w-4" />
            新建维护计划
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6 space-y-4">
        {/* Status Tabs */}
        <Tabs defaultValue="全部">
          <TabsList>
            {statusTabs.map((tab) => (
              <TabsTrigger key={tab} value={tab} className="text-sm">
                {tab}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Filters */}
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[200px] max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input placeholder="搜索计划名称、设备..." className="pl-9" />
              </div>
              <Select>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="设备筛选" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部设备</SelectItem>
                  <SelectItem value="EQ-001">数控插齿机 YSD-2000</SelectItem>
                  <SelectItem value="EQ-002">数控滚齿机 YSD-1500</SelectItem>
                  <SelectItem value="EQ-003">数控铣齿机 YSD-1200</SelectItem>
                </SelectContent>
              </Select>
              <Select>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="维护类型" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部类型</SelectItem>
                  <SelectItem value="日常保养">日常保养</SelectItem>
                  <SelectItem value="定期检修">定期检修</SelectItem>
                  <SelectItem value="专项维护">专项维护</SelectItem>
                  <SelectItem value="季节性维护">季节性维护</SelectItem>
                </SelectContent>
              </Select>
              <Button variant="outline" size="sm">
                <SlidersHorizontal className="mr-1.5 h-3.5 w-3.5" />
                更多筛选
              </Button>
              <Button variant="ghost" size="sm" className="text-muted-foreground">
                重置
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Data Table */}
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2 flex flex-row items-center justify-between">
            <CardTitle className="text-base font-medium">
              维护计划列表
              <span className="ml-2 text-sm font-normal text-muted-foreground">
                共 {mockMaintenancePlans.length} 条
              </span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <MaintenanceTable plans={mockMaintenancePlans} />

            {/* Pagination */}
            <div className="mt-4 flex items-center justify-between">
              <p className="text-sm text-muted-foreground">
                显示 1-{mockMaintenancePlans.length} 条，共 {mockMaintenancePlans.length} 条
              </p>
              <div className="flex items-center gap-1">
                <Button variant="outline" size="sm" disabled>
                  上一页
                </Button>
                <Button variant="outline" size="sm" className="bg-primary text-primary-foreground">
                  1
                </Button>
                <Button variant="outline" size="sm">
                  2
                </Button>
                <Button variant="outline" size="sm">
                  下一页
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
