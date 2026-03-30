"use client";

import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { reportTypes, mockReportData, getReportTypeById } from "@/mock/reports";
import {
  OOEReportChart,
  FaultReportChart,
  MaintenanceReportChart,
  SparepartsReportChart,
  WorkOrderReportChart,
} from "@/components/reports/report-chart";
import { ReportTypeId } from "@/types/reports";

interface ReportDetailPageProps {
  params: Promise<{ id: string }>;
}

const reportComponents = {
  oee: OOEReportChart,
  fault: FaultReportChart,
  maintenance: MaintenanceReportChart,
  spareparts: SparepartsReportChart,
  workorder: WorkOrderReportChart,
};

export default async function ReportDetailPage({ params }: ReportDetailPageProps) {
  const { id } = await params;

  const reportType = getReportTypeById(id);
  const reportData = mockReportData[id as ReportTypeId];

  if (!reportType || !reportData) {
    notFound();
  }

  const ReportChartComponent = reportComponents[id as ReportTypeId];

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center gap-4">
            <Link href="/reports">
              <Button variant="ghost" size="sm" className="gap-1.5">
                <ArrowLeft className="h-4 w-4" />
                返回
              </Button>
            </Link>
            <div className="flex-1">
              <div className="flex items-center gap-2">
                <h1 className="text-2xl font-semibold tracking-tight">
                  {reportType.name}
                </h1>
                <Badge variant="outline" className="ml-2">
                  {id.toUpperCase()}
                </Badge>
              </div>
              <p className="text-sm text-muted-foreground">
                {reportType.description}
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-6 py-6 space-y-6">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="pb-2">
            <CardTitle className="text-base font-medium">关键指标</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {reportType.metrics.map((metric, index) => (
                <div
                  key={index}
                  className="bg-muted/30 rounded-lg p-4"
                >
                  <p className="text-sm text-muted-foreground">{metric.label}</p>
                  <div className="flex items-center gap-2 mt-1">
                    <span className="text-2xl font-bold">
                      {typeof metric.value === "number"
                        ? metric.value.toLocaleString()
                        : metric.value}
                      {metric.unit &&
                        !metric.value.toString().includes(metric.unit) && (
                          <span className="text-sm text-muted-foreground ml-1">
                            {metric.unit}
                          </span>
                        )}
                    </span>
                    {metric.change && (
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded ${
                          metric.trend === "up"
                            ? "bg-emerald-50 text-emerald-600"
                            : metric.trend === "down"
                            ? "bg-red-50 text-red-500"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {metric.change}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <ReportChartComponent data={reportData as any} />

        <div className="flex items-center justify-between text-sm text-muted-foreground">
          <span>数据更新时间: 2026-03-30 10:00</span>
          <Button variant="outline" size="sm">
            导出报表
          </Button>
        </div>
      </div>
    </div>
  );
}
