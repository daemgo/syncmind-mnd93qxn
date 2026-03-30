// Report type definitions for EAM analysis reports module

export type ReportTypeId = "oee" | "fault" | "maintenance" | "spareparts" | "workorder";

export interface ReportMetric {
  label: string;
  value: number | string;
  unit?: string;
  trend?: "up" | "down" | "stable";
  change?: string;
}

export interface OEEData {
  availability: number;
  performance: number;
  quality: number;
  oee: number;
  trend: Array<{
    month: string;
    availability: number;
    performance: number;
    quality: number;
    oee: number;
  }>;
}

export interface FaultTypeDistribution {
  name: string;
  count: number;
  fill: string;
}

export interface FaultData {
  totalCount: number;
  mtbf: number;
  mttr: number;
  distribution: FaultTypeDistribution[];
  trend: Array<{
    month: string;
    count: number;
    mtbf: number;
  }>;
}

export interface MaintenanceData {
  maintenanceCount: number;
  totalHours: number;
  sparepartsCost: number;
  totalCost: number;
  trend: Array<{
    month: string;
    count: number;
    hours: number;
    cost: number;
  }>;
}

export interface TopSparepart {
  name: string;
  code: string;
  quantity: number;
  amount: number;
}

export interface SparepartsData {
  outboundQuantity: number;
  outboundAmount: number;
  inventoryTurnover: number;
  topSpareparts: TopSparepart[];
  trend: Array<{
    month: string;
    quantity: number;
    amount: number;
  }>;
}

export interface WorkOrderData {
  orderCount: number;
  avgResponseTime: number;
  avgProcessingTime: number;
  completionRate: number;
  trend: Array<{
    month: string;
    count: number;
    responseTime: number;
    processingTime: number;
    completionRate: number;
  }>;
}

export type ReportData = {
  oee: OEEData;
  fault: FaultData;
  maintenance: MaintenanceData;
  spareparts: SparepartsData;
  workorder: WorkOrderData;
};

export interface ReportType {
  id: ReportTypeId;
  name: string;
  description: string;
  icon: string;
  metrics: ReportMetric[];
}

export interface ReportConfig {
  id: string;
  name: string;
  type: ReportTypeId;
  createdAt: string;
  updatedAt: string;
  timeRange: {
    start: string;
    end: string;
  };
}
