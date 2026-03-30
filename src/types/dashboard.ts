// Dashboard TypeScript type definitions

export type EquipmentStatus = "运行" | "停机" | "故障" | "维修中" | "备用";

export interface Equipment {
  id: string;
  code: string;
  name: string;
  type: string;
  location: string;
  status: EquipmentStatus;
  oee?: number;
  faultCount?: number;
}

export interface StatsCardData {
  title: string;
  value: string | number;
  change?: string;
  trend?: "up" | "down";
  icon: string;
  color: string;
  bg: string;
}

export interface EquipmentSummary {
  total: number;
  running: number;
  stopped: number;
  fault: number;
  maintenance: number;
}

export interface FaultWarning {
  id: string;
  equipmentCode: string;
  equipmentName: string;
  faultType: string;
  severity: "critical" | "warning";
  message: string;
  time: string;
}

export interface WorkOrder {
  id: string;
  code: string;
  equipmentName: string;
  faultType: string;
  priority: "紧急" | "高" | "中" | "低";
  status: string;
  reporter: string;
  reportTime: string;
}

export interface MaintenancePlan {
  id: string;
  code: string;
  name: string;
  equipmentName: string;
  status: string;
  progress: number;
  planEndDate: string;
}

export interface RankItem {
  rank: number;
  equipmentCode: string;
  equipmentName: string;
  value: number;
  unit: string;
}

export interface TrendDataPoint {
  date: string;
  value: number;
  secondaryValue?: number;
}

export interface OEEGaugeData {
  value: number;
  availability: number;
  performance: number;
  quality: number;
}

export interface ZoneEquipment {
  zone: string;
  equipment: Equipment[];
}

export interface DashboardData {
  equipmentSummary: EquipmentSummary;
  equipmentList: Equipment[];
  oeeGauge: OEEGaugeData;
  maintenanceRate: number;
  faultWarnings: FaultWarning[];
  pendingWorkOrders: WorkOrder[];
  maintenancePlans: MaintenancePlan[];
  topFaultEquipment: RankItem[];
  topInefficientEquipment: RankItem[];
  oeeTrend: TrendDataPoint[];
  faultRateTrend: TrendDataPoint[];
  maintenanceCostTrend: TrendDataPoint[];
}
