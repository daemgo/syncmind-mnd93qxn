// Mock data for EAM analysis reports

import { ReportType, ReportData, OEEData, FaultData, MaintenanceData, SparepartsData, WorkOrderData } from "@/types/reports";

export const reportTypes: ReportType[] = [
  {
    id: "oee",
    name: "设备OEE分析",
    description: "设备综合效率分析，包含可用率、性能率、质量率指标",
    icon: "Activity",
    metrics: [
      { label: "可用率", value: "92.3%", unit: "%", trend: "up", change: "+2.1%" },
      { label: "性能率", value: "85.6%", unit: "%", trend: "up", change: "+1.8%" },
      { label: "质量率", value: "98.2%", unit: "%", trend: "stable", change: "+0.3%" },
      { label: "综合OEE", value: "78.4%", unit: "%", trend: "up", change: "+3.5%" },
    ],
  },
  {
    id: "fault",
    name: "故障统计分析",
    description: "设备故障次数、类型分布、MTBF等指标分析",
    icon: "AlertTriangle",
    metrics: [
      { label: "故障次数", value: 24, unit: "次", trend: "down", change: "-15.8%" },
      { label: "故障类型分布", value: "5", unit: "类", trend: "stable", change: "0" },
      { label: "故障间隔时间", value: 186, unit: "小时", trend: "up", change: "+12.3%" },
      { label: "MTBF", value: 210, unit: "小时", trend: "up", change: "+8.5%" },
    ],
  },
  {
    id: "maintenance",
    name: "维护成本分析",
    description: "维护次数、工时、备件消耗及总成本分析",
    icon: "Wrench",
    metrics: [
      { label: "维护次数", value: 156, unit: "次", trend: "up", change: "+5.4%" },
      { label: "维护工时", value: 1248, unit: "小时", trend: "down", change: "-3.2%" },
      { label: "备件消耗", value: "¥28.5万", unit: "元", trend: "up", change: "+7.8%" },
      { label: "维护总成本", value: "¥45.2万", unit: "元", trend: "up", change: "+4.2%" },
    ],
  },
  {
    id: "spareparts",
    name: "备件消耗分析",
    description: "备件出库数量、金额、库存周转率分析",
    icon: "Package",
    metrics: [
      { label: "出库数量", value: 2340, unit: "件", trend: "up", change: "+12.5%" },
      { label: "出库金额", value: "¥56.8万", unit: "元", trend: "up", change: "+8.3%" },
      { label: "库存周转率", value: "4.2", unit: "次/年", trend: "up", change: "+0.5%" },
      { label: "TOP消耗备件", value: "轴承组件", unit: "", trend: "stable", change: "" },
    ],
  },
  {
    id: "workorder",
    name: "工单执行分析",
    description: "工单数量、响应时间、处理时间、完成率分析",
    icon: "ClipboardList",
    metrics: [
      { label: "工单数量", value: 328, unit: "单", trend: "up", change: "+18.2%" },
      { label: "平均响应时间", value: 25, unit: "分钟", trend: "down", change: "-32.5%" },
      { label: "平均处理时间", value: 4.5, unit: "小时", trend: "down", change: "-15.6%" },
      { label: "完成率", value: "94.8%", unit: "%", trend: "up", change: "+2.3%" },
    ],
  },
];

export const mockReportData: ReportData = {
  oee: {
    availability: 92.3,
    performance: 85.6,
    quality: 98.2,
    oee: 78.4,
    trend: [
      { month: "2025-10", availability: 89.5, performance: 82.3, quality: 97.8, oee: 72.1 },
      { month: "2025-11", availability: 90.8, performance: 83.5, quality: 98.0, oee: 74.5 },
      { month: "2025-12", availability: 91.2, performance: 84.1, quality: 97.9, oee: 75.3 },
      { month: "2026-01", availability: 90.5, performance: 84.8, quality: 98.1, oee: 75.9 },
      { month: "2026-02", availability: 91.8, performance: 85.2, quality: 98.3, oee: 77.2 },
      { month: "2026-03", availability: 92.3, performance: 85.6, quality: 98.2, oee: 78.4 },
    ],
  },
  fault: {
    totalCount: 24,
    mtbf: 210,
    mttr: 8.5,
    distribution: [
      { name: "机械故障", count: 8, fill: "var(--color-chart-1)" },
      { name: "电气故障", count: 6, fill: "var(--color-chart-2)" },
      { name: "液压故障", count: 5, fill: "var(--color-chart-3)" },
      { name: "软件故障", count: 3, fill: "var(--color-chart-4)" },
      { name: "其他", count: 2, fill: "var(--color-chart-5)" },
    ],
    trend: [
      { month: "2025-10", count: 6, mtbf: 168 },
      { month: "2025-11", count: 5, mtbf: 180 },
      { month: "2025-12", count: 4, mtbf: 195 },
      { month: "2026-01", count: 4, mtbf: 198 },
      { month: "2026-02", count: 3, mtbf: 205 },
      { month: "2026-03", count: 2, mtbf: 210 },
    ],
  },
  maintenance: {
    maintenanceCount: 156,
    totalHours: 1248,
    sparepartsCost: 285000,
    totalCost: 452000,
    trend: [
      { month: "2025-10", count: 22, hours: 176, cost: 68000 },
      { month: "2025-11", count: 25, hours: 198, cost: 72000 },
      { month: "2025-12", count: 28, hours: 215, cost: 78000 },
      { month: "2026-01", count: 26, hours: 208, cost: 74000 },
      { month: "2026-02", count: 27, hours: 220, cost: 76000 },
      { month: "2026-03", count: 28, hours: 231, cost: 86000 },
    ],
  },
  spareparts: {
    outboundQuantity: 2340,
    outboundAmount: 568000,
    inventoryTurnover: 4.2,
    topSpareparts: [
      { name: "深沟球轴承", code: "SP-001", quantity: 156, amount: 23400 },
      { name: "液压密封圈", code: "SP-015", quantity: 128, amount: 19200 },
      { name: "润滑脂", code: "SP-022", quantity: 95, amount: 14250 },
      { name: "制动片", code: "SP-008", quantity: 72, amount: 21600 },
      { name: "滤芯", code: "SP-031", quantity: 68, amount: 10200 },
    ],
    trend: [
      { month: "2025-10", quantity: 320, amount: 82000 },
      { month: "2025-11", quantity: 385, amount: 92000 },
      { month: "2025-12", quantity: 420, amount: 98000 },
      { month: "2026-01", quantity: 380, amount: 89000 },
      { month: "2026-02", quantity: 395, amount: 95000 },
      { month: "2026-03", quantity: 440, amount: 112000 },
    ],
  },
  workorder: {
    orderCount: 328,
    avgResponseTime: 25,
    avgProcessingTime: 4.5,
    completionRate: 94.8,
    trend: [
      { month: "2025-10", count: 45, responseTime: 42, processingTime: 5.8, completionRate: 88.9 },
      { month: "2025-11", count: 52, responseTime: 38, processingTime: 5.4, completionRate: 90.4 },
      { month: "2025-12", count: 58, responseTime: 32, processingTime: 5.1, completionRate: 91.4 },
      { month: "2026-01", count: 55, responseTime: 28, processingTime: 4.9, completionRate: 93.6 },
      { month: "2026-02", count: 56, responseTime: 26, processingTime: 4.7, completionRate: 94.2 },
      { month: "2026-03", count: 62, responseTime: 25, processingTime: 4.5, completionRate: 94.8 },
    ],
  },
};

export function getReportDataById(id: string): OEEData | FaultData | MaintenanceData | SparepartsData | WorkOrderData | undefined {
  if (id in mockReportData) {
    return mockReportData[id as keyof typeof mockReportData];
  }
  return undefined;
}

export function getReportTypeById(id: string): ReportType | undefined {
  return reportTypes.find((r) => r.id === id);
}
