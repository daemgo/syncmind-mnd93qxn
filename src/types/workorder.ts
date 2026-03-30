export type WorkOrderStatus = "待派工" | "已派工" | "执行中" | "待验收" | "已完成" | "已取消";

export type Priority = "紧急" | "高" | "中" | "低";

export type OrderType = "故障报修" | "预防性维护" | "点检工单" | "其他";

export type FaultType = "机械故障" | "电气故障" | "液压故障" | "软件故障" | "其他";

export interface Equipment {
  id: string;
  code: string;
  name: string;
}

export interface User {
  id: string;
  name: string;
}

export interface Sparepart {
  id: string;
  code: string;
  name: string;
  quantity: number;
}

export interface WorkOrder {
  id: string;
  code: string;
  orderType: OrderType;
  equipment: Equipment;
  faultType: FaultType;
  faultDescription: string;
  faultLocation: string;
  priority: Priority;
  status: WorkOrderStatus;
  reporter: User;
  reportTime: string;
  dispatcher?: User;
  dispatchTime?: string;
  assignee?: User[];
  startTime?: string;
  endTime?: string;
  actualHours?: number;
  rootCause?: string;
  solution?: string;
  usedSpareparts?: Sparepart[];
  acceptor?: User;
  acceptTime?: string;
  acceptComment?: string;
  remark?: string;
}

export const WORK_ORDER_STATUS_OPTIONS: WorkOrderStatus[] = [
  "待派工",
  "已派工",
  "执行中",
  "待验收",
  "已完成",
  "已取消",
];

export const PRIORITY_OPTIONS: Priority[] = ["紧急", "高", "中", "低"];

export const ORDER_TYPE_OPTIONS: OrderType[] = ["故障报修", "预防性维护", "点检工单", "其他"];

export const FAULT_TYPE_OPTIONS: FaultType[] = ["机械故障", "电气故障", "液压故障", "软件故障", "其他"];
