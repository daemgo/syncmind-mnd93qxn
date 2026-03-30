"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { Plus, Search } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SparepartsTable } from "@/components/spareparts/spareparts-table";
import { spareparts } from "@/mock/spareparts";
import { SPAREPART_CATEGORIES } from "@/types/spareparts";

const categoryTabs = ["全部", ...SPAREPART_CATEGORIES];

export default function SparepartsListPage() {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("全部");
  const [showAlertOnly, setShowAlertOnly] = useState(false);

  const filteredSpareparts = useMemo(() => {
    return spareparts.filter((sp) => {
      // Category filter
      if (selectedCategory !== "全部" && sp.category !== selectedCategory) {
        return false;
      }
      // Alert filter
      if (showAlertOnly && sp.currentStock >= sp.safeStock && !sp.alert) {
        return false;
      }
      // Search filter
      if (searchQuery) {
        const query = searchQuery.toLowerCase();
        return (
          sp.code.toLowerCase().includes(query) ||
          sp.name.toLowerCase().includes(query) ||
          sp.model?.toLowerCase().includes(query) ||
          sp.supplier?.toLowerCase().includes(query)
        );
      }
      return true;
    });
  }, [searchQuery, selectedCategory, showAlertOnly]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-semibold tracking-tight">备品备件管理</h1>
            <p className="text-sm text-muted-foreground">
              管理设备维修用备件库存
            </p>
          </div>
          <Button asChild>
            <Link href="/spareparts/new">
              <Plus className="mr-1.5 h-4 w-4" />
              新建备件
            </Link>
          </Button>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6 space-y-4">
        {/* Category Tabs */}
        <Tabs
          value={selectedCategory}
          onValueChange={setSelectedCategory}
        >
          <TabsList>
            {categoryTabs.map((tab) => (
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
                <Input
                  placeholder="搜索编码、名称、型号..."
                  className="pl-9"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Select value={showAlertOnly ? "alert" : "all"} onValueChange={(v) => setShowAlertOnly(v === "alert")}>
                <SelectTrigger className="w-[140px]">
                  <SelectValue placeholder="库存状态" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">全部库存</SelectItem>
                  <SelectItem value="alert">仅预警</SelectItem>
                </SelectContent>
              </Select>
              <Button
                variant="ghost"
                size="sm"
                className="text-muted-foreground"
                onClick={() => {
                  setSearchQuery("");
                  setSelectedCategory("全部");
                  setShowAlertOnly(false);
                }}
              >
                重置
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Data Table */}
        <SparepartsTable spareparts={filteredSpareparts} />
      </div>
    </div>
  );
}
