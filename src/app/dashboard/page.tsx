"use client";

import { useState, useEffect } from "react";
import { Activity, AlertTriangle, Clock, Settings2, Maximize2, RefreshCw } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

import { StatsCard, EquipmentSummaryCard, OEEGaugeCard, MaintenanceRateCard } from "@/components/dashboard/stats-card";
import { EquipmentGrid, ZoneEquipmentGrid } from "@/components/dashboard/equipment-grid";
import { AlertList, WorkOrderList } from "@/components/dashboard/alert-list";
import { RankList, MaintenanceProgressList } from "@/components/dashboard/rank-list";
import { TrendChart, MaintenanceCostChart } from "@/components/dashboard/trend-chart";

import {
  equipmentList,
  equipmentSummary,
  oeeGauge,
  maintenanceRate,
  faultWarnings,
  pendingWorkOrders,
  maintenancePlans,
  topFaultEquipment,
  topInefficientEquipment,
  oeeTrend,
  faultRateTrend,
  maintenanceCostTrend,
  zoneEquipment,
} from "@/mock/dashboard";

export default function DashboardPage() {
  const [lastUpdate, setLastUpdate] = useState(new Date());
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Auto refresh every 5 seconds
  useEffect(() => {
    const interval = setInterval(() => {
      handleRefresh();
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  // Fullscreen change detection
  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };

    document.addEventListener("fullscreenchange", handleFullscreenChange);
    return () => document.removeEventListener("fullscreenchange", handleFullscreenChange);
  }, []);

  const handleRefresh = () => {
    setIsRefreshing(true);
    // Simulate data refresh
    setTimeout(() => {
      setLastUpdate(new Date());
      setIsRefreshing(false);
    }, 500);
  };

  const toggleFullscreen = async () => {
    if (!document.fullscreenElement) {
      await document.documentElement.requestFullscreen();
    } else {
      await document.exitFullscreen();
    }
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString("zh-CN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
  };

  return (
    <div className="min-h-screen bg-slate-900">
      {/* Dashboard Header */}
      <header className="border-b border-slate-700 bg-slate-800/80 backdrop-blur supports-[backdrop-filter]:bg-slate-800/60 sticky top-0 z-20">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-blue-500/20 rounded-lg">
                  <Activity className="h-6 w-6 text-blue-400" />
                </div>
                <div>
                  <h1 className="text-xl font-semibold text-white tracking-tight">EAM 监控大屏</h1>
                  <p className="text-sm text-slate-400">长机科技设备管理系统</p>
                </div>
              </div>
              <Badge variant="outline" className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30">
                <span className="mr-1.5 h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                实时监控
              </Badge>
            </div>

            <div className="flex items-center gap-3">
              {/* Last update time */}
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <Clock className="h-4 w-4" />
                <span>最后更新: {formatTime(lastUpdate)}</span>
              </div>

              {/* Auto refresh indicator */}
              <div className="flex items-center gap-2 text-sm text-slate-400">
                <RefreshCw className={`h-4 w-4 ${isRefreshing ? "animate-spin" : ""}`} />
                <span>5秒自动刷新</span>
              </div>

              {/* Refresh button */}
              <Button
                variant="outline"
                size="sm"
                onClick={handleRefresh}
                className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
              >
                <RefreshCw className={`h-4 w-4 mr-1 ${isRefreshing ? "animate-spin" : ""}`} />
                刷新
              </Button>

              {/* Fullscreen button */}
              <Button
                variant="outline"
                size="sm"
                onClick={toggleFullscreen}
                className="border-slate-600 text-slate-300 hover:bg-slate-700 hover:text-white"
              >
                <Maximize2 className="h-4 w-4 mr-1" />
                {isFullscreen ? "退出全屏" : "全屏"}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Dashboard Content - 5 Zone Grid Layout */}
      <main className="container mx-auto px-6 py-6">
        {/* Zone 1: Global Status (Top) - 3 cards */}
        <section className="mb-6">
          <div className="grid gap-4 lg:grid-cols-3">
            <EquipmentSummaryCard {...equipmentSummary} />
            <OEEGaugeCard {...oeeGauge} />
            <MaintenanceRateCard rate={maintenanceRate} />
          </div>
        </section>

        {/* Zone 2 & 3: Middle Row - Equipment Grid (Left) + Key Metrics (Right) */}
        <section className="mb-6">
          <div className="grid gap-4 lg:grid-cols-3">
            {/* Zone 2: Equipment Status Grid */}
            <div className="lg:col-span-1">
              <ZoneEquipmentGrid zones={zoneEquipment} />
            </div>

            {/* Zone 3: Key Metrics - Top 5 Lists */}
            <div className="lg:col-span-2">
              <div className="grid gap-4 md:grid-cols-2">
                <RankList items={topFaultEquipment} title="TOP5 故障设备" />
                <RankList items={topInefficientEquipment} title="TOP5 低效设备" unit="%">
                </RankList>
              </div>
              <div className="mt-4">
                <MaintenanceProgressList plans={maintenancePlans} title="维护计划进度" />
              </div>
            </div>
          </div>
        </section>

        {/* Zone 4 & 5: Bottom Row - Real-time Alerts (Left) + Trend Charts (Right) */}
        <section>
          <div className="grid gap-4 lg:grid-cols-2">
            {/* Zone 4: Real-time Alerts */}
            <div className="grid gap-4 md:grid-cols-2">
              <AlertList alerts={faultWarnings} title="故障预警" />
              <WorkOrderList workOrders={pendingWorkOrders} title="待处理工单" />
            </div>

            {/* Zone 5: Trend Analysis */}
            <div className="grid gap-4 md:grid-cols-3">
              <TrendChart
                data={oeeTrend}
                title="OEE趋势"
                color="var(--color-emerald-500)"
                unit="%"
              />
              <TrendChart
                data={faultRateTrend}
                title="故障率趋势"
                color="var(--color-red-500)"
                unit="%"
              />
              <MaintenanceCostChart
                data={maintenanceCostTrend}
                title="维护成本趋势"
                color="var(--color-amber-500)"
                unit="万元"
              />
            </div>
          </div>
        </section>

        {/* Equipment Grid Summary (Full width) */}
        <section className="mt-6">
          <EquipmentGrid equipment={equipmentList} title="设备状态总览" />
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-700 mt-8">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between text-sm text-slate-500">
            <span>EAM设备管理系统 v1.0</span>
            <span>支持屏幕尺寸: 55寸 - 98寸</span>
            <span>数据刷新间隔: 5秒</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
