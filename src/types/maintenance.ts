// 预防性维护类型定义

export type MaintenanceStatus = "待执行" | "执行中" | "已完成" | "已延期";

export type MaintenanceType = "日常保养" | "定期检修" | "专项维护" | "季节性维护";

export type TriggerType = "时间触发" | "计量触发" | "混合触发";

export interface MaintenancePlan {
  id: string;
  code: string;
  name: string;
  equipment: EquipmentRef;
  maintenanceType: MaintenanceType;
  triggerType: TriggerType;
  cycle?: string;
  runHourThreshold?: number;
  content: string;
  spareparts: SparepartRef[];
  estimatedHours?: number;
  owner?: string;
  assignee?: string;
  planStartDate?: string;
  planEndDate?: string;
  actualStartDate?: string;
  actualEndDate?: string;
  status: MaintenanceStatus;
  remark?: string;
}

export interface EquipmentRef {
  id: string;
  code: string;
  name: string;
}

export interface SparepartRef {
  id: string;
  code: string;
  name: string;
  quantity?: number;
}

export const MAINTENANCE_STATUS_OPTIONS: MaintenanceStatus[] = [
  "待执行",
  "执行中",
  "已完成",
  "已延期",
];

export const MAINTENANCE_TYPE_OPTIONS: MaintenanceType[] = [
  "日常保养",
  "定期检修",
  "专项维护",
  "季节性维护",
];

export const TRIGGER_TYPE_OPTIONS: TriggerType[] = [
  "时间触发",
  "计量触发",
  "混合触发",
];

export function getMaintenanceStatusVariant(
  status: MaintenanceStatus
): "default" | "secondary" | "outline" | "destructive" {
  switch (status) {
    case "已完成":
      return "default";
    case "执行中":
      return "secondary";
    case "待执行":
      return "outline";
    case "已延期":
      return "destructive";
    default:
      return "outline";
  }
}
