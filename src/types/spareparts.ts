// Spareparts type definitions for EAM system

export interface Sparepart {
  id: string;
  code: string;
  name: string;
  model?: string;
  category: SparepartCategory;
  unit: SparepartUnit;
  safeStock: number;
  currentStock: number;
  alert: boolean;
  location?: string;
  equipment?: string[];
  supplier?: string;
  price?: number;
  remark?: string;
  createdAt: string;
  updatedAt: string;
}

export type SparepartCategory =
  | "机械配件"
  | "电气元件"
  | "液压元件"
  | "刀具"
  | "润滑油脂"
  | "其他";

export type SparepartUnit = "个" | "件" | "套" | "台" | "升" | "公斤";

export const SPAREPART_CATEGORIES: SparepartCategory[] = [
  "机械配件",
  "电气元件",
  "液压元件",
  "刀具",
  "润滑油脂",
  "其他",
];

export const SPAREPART_UNITS: SparepartUnit[] = [
  "个",
  "件",
  "套",
  "台",
  "升",
  "公斤",
];
