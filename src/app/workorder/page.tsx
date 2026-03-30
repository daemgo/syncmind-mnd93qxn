"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { WorkOrderTable } from "@/components/workorder/workorder-table";
import { mockWorkOrders, getWorkOrderById } from "@/mock/workorder";
import { WORK_ORDER_STATUS_OPTIONS } from "@/types/workorder";
import { Plus, Search } from "lucide-react";
import Link from "next/link";

const statusTabs = ["全部", ...WORK_ORDER_STATUS_OPTIONS];

export default function WorkOrderListPage() {
  const [activeTab, setActiveTab] = useState("全部");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredWorkOrders = mockWorkOrders.filter((wo) => {
    const matchesTab = activeTab === "全部" || wo.status === activeTab;
    const matchesSearch =
      searchQuery === "" ||
      wo.code.toLowerCase().includes(searchQuery.toLowerCase()) ||
      wo.equipment.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      wo.faultDescription.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesTab && matchesSearch;
  });

  const statusCounts = WORK_ORDER_STATUS_OPTIONS.reduce(
    (acc, status) => {
      acc[status] = mockWorkOrders.filter((wo) => wo.status === status).length;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">维修工单管理</h1>
            <p className="text-sm text-muted-foreground">管理设备维修工单的全生命周期</p>
          </div>
          <Button asChild>
            <Link href="/workorder/new">
              <Plus className="mr-1.5 h-4 w-4" />
              新建工单
            </Link>
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6 space-y-6">
        <Card className="hover:shadow-md transition-shadow">
          <CardContent className="p-4">
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-[200px] max-w-sm">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="搜索工单编号、设备名称..."
                  className="pl-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <div className="flex items-center gap-2 flex-wrap">
              {statusTabs.map((tab) => (
                <Badge
                  key={tab}
                  variant={activeTab === tab ? "default" : "outline"}
                  className="cursor-pointer"
                  onClick={() => setActiveTab(tab)}
                >
                  {tab}
                  {tab !== "全部" && (
                    <span className="ml-1 text-xs opacity-70">{statusCounts[tab] || 0}</span>
                  )}
                </Badge>
              ))}
            </div>
          </CardHeader>
          <CardContent>
            <WorkOrderTable workOrders={filteredWorkOrders} />
            <div className="mt-4 text-sm text-muted-foreground">
              共 {filteredWorkOrders.length} 条工单
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
