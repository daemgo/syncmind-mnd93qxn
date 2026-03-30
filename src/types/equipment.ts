export type EquipmentType =
  | "数控插齿机"
  | "数控滚齿机"
  | "数控铣齿机"
  | "齿条加工设备"
  | "刮齿机"
  | "其他";

export type EquipmentStatus =
  | "运行"
  | "停机"
  | "故障"
  | "维修中"
  | "备用";

export interface Equipment {
  id: string;
  code: string;
  name: string;
  type: EquipmentType;
  model: string;
  manufacturer: string;
  manufactureDate: string;
  location: string;
  productionLine: string;
  siemensModel: string;
  status: EquipmentStatus;
  purchaseDate: string;
  startupDate: string;
  designedCapacity: number;
  totalRunHours: number;
  maintenanceOwner: string;
  specs: Record<string, string>;
  remark: string;
}

export type EquipmentFormData = Omit<Equipment, "id">;
