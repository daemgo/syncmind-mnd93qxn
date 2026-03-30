// Mock data for EAM monitoring dashboard

import type {
  Equipment,
  EquipmentSummary,
  FaultWarning,
  WorkOrder,
  MaintenancePlan,
  RankItem,
  TrendDataPoint,
  OEEGaugeData,
  ZoneEquipment,
} from "@/types/dashboard";

// Equipment status colors for grid
export const equipmentStatusColors: Record<string, { bg: string; text: string; border: string }> = {
  "运行": { bg: "bg-emerald-500/20", text: "text-emerald-400", border: "border-emerald-500/50" },
  "停机": { bg: "bg-slate-500/20", text: "text-slate-400", border: "border-slate-500/50" },
  "故障": { bg: "bg-red-500/20", text: "text-red-400", border: "border-red-500/50" },
  "维修中": { bg: "bg-amber-500/20", text: "text-amber-400", border: "border-amber-500/50" },
  "备用": { bg: "bg-blue-500/20", text: "text-blue-400", border: "border-blue-500/50" },
};

// Equipment list (12 items: 8 running, 2 stopped, 1 fault, 1 maintenance)
export const equipmentList: Equipment[] = [
  { id: "EQ-001", code: "EQ-001", name: "数控插齿机 A1", type: "数控插齿机", location: "产线1-1", status: "运行", oee: 92 },
  { id: "EQ-002", code: "EQ-002", name: "数控滚齿机 A2", type: "数控滚齿机", location: "产线1-2", status: "运行", oee: 88 },
  { id: "EQ-003", code: "EQ-003", name: "数控铣齿机 B1", type: "数控铣齿机", location: "产线2-1", status: "运行", oee: 85 },
  { id: "EQ-004", code: "EQ-004", name: "齿条加工设备 C1", type: "齿条加工设备", location: "产线2-2", status: "故障", oee: 0, faultCount: 5 },
  { id: "EQ-005", code: "EQ-005", name: "刮齿机 D1", type: "刮齿机", location: "产线3-1", status: "运行", oee: 91 },
  { id: "EQ-006", code: "EQ-006", name: "数控插齿机 A3", type: "数控插齿机", location: "产线3-2", status: "运行", oee: 87 },
  { id: "EQ-007", code: "EQ-007", name: "数控滚齿机 B2", type: "数控滚齿机", location: "产线4-1", status: "停机", oee: 0 },
  { id: "EQ-008", code: "EQ-008", name: "数控铣齿机 B3", type: "数控铣齿机", location: "产线4-2", status: "运行", oee: 83 },
  { id: "EQ-009", code: "EQ-009", name: "齿条加工设备 C2", type: "齿条加工设备", location: "产线5-1", status: "维修中", oee: 0 },
  { id: "EQ-010", code: "EQ-010", name: "刮齿机 D2", type: "刮齿机", location: "产线5-2", status: "运行", oee: 89 },
  { id: "EQ-011", code: "EQ-011", name: "数控插齿机 A4", type: "数控插齿机", location: "产线6-1", status: "运行", oee: 86 },
  { id: "EQ-012", code: "EQ-012", name: "数控滚齿机 B4", type: "数控滚齿机", location: "产线6-2", status: "停机", oee: 0 },
];

// Equipment summary stats
export const equipmentSummary: EquipmentSummary = {
  total: 12,
  running: 8,
  stopped: 2,
  fault: 1,
  maintenance: 1,
};

// OEE Gauge data
export const oeeGauge: OEEGaugeData = {
  value: 82.5,
  availability: 91.2,
  performance: 90.5,
  quality: 99.8,
};

// Maintenance rate
export const maintenanceRate = 85;

// Fault warnings (3-4 active)
export const faultWarnings: FaultWarning[] = [
  {
    id: "FW-001",
    equipmentCode: "EQ-004",
    equipmentName: "齿条加工设备 C1",
    faultType: "机械故障",
    severity: "critical",
    message: "主轴振动异常超过阈值",
    time: "2026-03-30 14:25",
  },
  {
    id: "FW-002",
    equipmentCode: "EQ-007",
    equipmentName: "数控滚齿机 B2",
    faultType: "电气故障",
    severity: "warning",
    message: "伺服电机温度偏高",
    time: "2026-03-30 13:45",
  },
  {
    id: "FW-003",
    equipmentCode: "EQ-012",
    equipmentName: "数控滚齿机 B4",
    faultType: "液压故障",
    severity: "warning",
    message: "液压站压力波动",
    time: "2026-03-30 12:30",
  },
  {
    id: "FW-004",
    equipmentCode: "EQ-002",
    equipmentName: "数控滚齿机 A2",
    faultType: "软件故障",
    severity: "warning",
    message: "CNC系统报警S0123",
    time: "2026-03-30 11:15",
  },
];

// Pending work orders (5-6)
export const pendingWorkOrders: WorkOrder[] = [
  {
    id: "WO-202603001",
    code: "WO-202603001",
    equipmentName: "齿条加工设备 C1",
    faultType: "机械故障",
    priority: "紧急",
    status: "已派工",
    reporter: "张操作",
    reportTime: "2026-03-30 14:25",
  },
  {
    id: "WO-202603002",
    code: "WO-202603002",
    equipmentName: "数控滚齿机 B2",
    faultType: "电气故障",
    priority: "高",
    status: "待派工",
    reporter: "李值班",
    reportTime: "2026-03-30 13:45",
  },
  {
    id: "WO-202603003",
    code: "WO-202603003",
    equipmentName: "数控插齿机 A4",
    faultType: "日常保养",
    priority: "中",
    status: "执行中",
    reporter: "王班长",
    reportTime: "2026-03-30 09:00",
  },
  {
    id: "WO-202603004",
    code: "WO-202603004",
    equipmentName: "刮齿机 D2",
    faultType: "定期检修",
    priority: "中",
    status: "待派工",
    reporter: "赵师傅",
    reportTime: "2026-03-29 16:30",
  },
  {
    id: "WO-202603005",
    code: "WO-202603005",
    equipmentName: "数控铣齿机 B3",
    faultType: "点检工单",
    priority: "低",
    status: "待派工",
    reporter: "刘工",
    reportTime: "2026-03-29 14:00",
  },
  {
    id: "WO-202603006",
    code: "WO-202603006",
    equipmentName: "齿条加工设备 C2",
    faultType: "预防性维护",
    priority: "高",
    status: "已派工",
    reporter: "陈主任",
    reportTime: "2026-03-29 10:00",
  },
];

// Maintenance plans
export const maintenancePlans: MaintenancePlan[] = [
  { id: "MP-001", code: "MP-001", name: "数控插齿机A系列月保", equipmentName: "数控插齿机 A1/A3/A4", status: "执行中", progress: 75, planEndDate: "2026-03-31" },
  { id: "MP-002", code: "MP-002", name: "数控滚齿机季度检修", equipmentName: "数控滚齿机 A2/B2/B4", status: "待执行", progress: 0, planEndDate: "2026-04-15" },
  { id: "MP-003", code: "MP-003", name: "铣齿机换油维护", equipmentName: "数控铣齿机 B1/B3", status: "已完成", progress: 100, planEndDate: "2026-03-28" },
  { id: "MP-004", code: "MP-004", name: "刮齿机刀片更换", equipmentName: "刮齿机 D1/D2", status: "执行中", progress: 50, planEndDate: "2026-03-30" },
];

// TOP5 Fault equipment
export const topFaultEquipment: RankItem[] = [
  { rank: 1, equipmentCode: "EQ-004", equipmentName: "齿条加工设备 C1", value: 12, unit: "次" },
  { rank: 2, equipmentCode: "EQ-007", equipmentName: "数控滚齿机 B2", value: 8, unit: "次" },
  { rank: 3, equipmentCode: "EQ-012", equipmentName: "数控滚齿机 B4", value: 6, unit: "次" },
  { rank: 4, equipmentCode: "EQ-003", equipmentName: "数控铣齿机 B1", value: 4, unit: "次" },
  { rank: 5, equipmentCode: "EQ-002", equipmentName: "数控滚齿机 A2", value: 3, unit: "次" },
];

// TOP5 Inefficient equipment (sorted by OEE asc)
export const topInefficientEquipment: RankItem[] = [
  { rank: 1, equipmentCode: "EQ-008", equipmentName: "数控铣齿机 B3", value: 83, unit: "%" },
  { rank: 2, equipmentCode: "EQ-003", equipmentName: "数控铣齿机 B1", value: 85, unit: "%" },
  { rank: 3, equipmentCode: "EQ-011", equipmentName: "数控插齿机 A4", value: 86, unit: "%" },
  { rank: 4, equipmentCode: "EQ-006", equipmentName: "数控插齿机 A3", value: 87, unit: "%" },
  { rank: 5, equipmentCode: "EQ-010", equipmentName: "刮齿机 D2", value: 89, unit: "%" },
];

// 7-day OEE trend data
export const oeeTrend: TrendDataPoint[] = [
  { date: "03-24", value: 78.5 },
  { date: "03-25", value: 79.2 },
  { date: "03-26", value: 81.0 },
  { date: "03-27", value: 80.5 },
  { date: "03-28", value: 82.8 },
  { date: "03-29", value: 81.5 },
  { date: "03-30", value: 82.5 },
];

// 7-day Fault rate trend (%)
export const faultRateTrend: TrendDataPoint[] = [
  { date: "03-24", value: 4.2 },
  { date: "03-25", value: 3.8 },
  { date: "03-26", value: 2.5 },
  { date: "03-27", value: 3.2 },
  { date: "03-28", value: 2.1 },
  { date: "03-29", value: 2.8 },
  { date: "03-30", value: 3.5 },
];

// 7-day Maintenance cost trend (万元)
export const maintenanceCostTrend: TrendDataPoint[] = [
  { date: "03-24", value: 2.8 },
  { date: "03-25", value: 1.5 },
  { date: "03-26", value: 3.2 },
  { date: "03-27", value: 2.1 },
  { date: "03-28", value: 1.8 },
  { date: "03-29", value: 4.5 },
  { date: "03-30", value: 2.3 },
];

// Zone grouping
export const zoneEquipment: ZoneEquipment[] = [
  {
    zone: "产线1",
    equipment: [equipmentList[0], equipmentList[1]],
  },
  {
    zone: "产线2",
    equipment: [equipmentList[2], equipmentList[3]],
  },
  {
    zone: "产线3",
    equipment: [equipmentList[4], equipmentList[5]],
  },
  {
    zone: "产线4",
    equipment: [equipmentList[6], equipmentList[7]],
  },
  {
    zone: "产线5",
    equipment: [equipmentList[8], equipmentList[9]],
  },
  {
    zone: "产线6",
    equipment: [equipmentList[10], equipmentList[11]],
  },
];
