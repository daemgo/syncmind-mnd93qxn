// CRM System Dictionary - Status Flows and Select Options

// Customer Status Flow
export const CUSTOMER_STATUS = [
  { label: "潜在客户", value: "潜在客户", color: "gray" },
  { label: "意向客户", value: "意向客户", color: "blue" },
  { label: "成交客户", value: "成交客户", color: "green" },
  { label: "已流失", value: "已流失", color: "red" },
] as const;

// Sales Opportunity Stage Flow
export const OPPORTUNITY_STAGE = [
  { label: "线索获取", value: "线索获取", probability: 10, color: "gray" },
  { label: "需求确认", value: "需求确认", probability: 25, color: "blue" },
  { label: "方案制定", value: "方案制定", probability: 50, color: "purple" },
  { label: "商务谈判", value: "商务谈判", probability: 75, color: "orange" },
  { label: "合同签订", value: "合同签订", probability: 90, color: "green" },
  { label: "已成交", value: "已成交", probability: 100, color: "green" },
  { label: "已失败", value: "已失败", probability: 0, color: "red" },
] as const;

// Contract Status Flow
export const CONTRACT_STATUS = [
  { label: "执行中", value: "执行中", color: "blue" },
  { label: "已完结", value: "已完结", color: "green" },
] as const;

// Customer Scale Options
export const CUSTOMER_SCALE = [
  { label: "小型（50人以下）", value: "小型" },
  { label: "中型（50-200人）", value: "中型" },
  { label: "大型（200-1000人）", value: "大型" },
  { label: "集团（1000人以上）", value: "集团" },
] as const;

// Customer Source Options
export const CUSTOMER_SOURCE = [
  { label: "官网表单/广告", value: "官网" },
  { label: "客户推荐", value: "转介绍" },
  { label: "线下展会活动", value: "展会" },
  { label: "其他渠道", value: "其他" },
] as const;

// Follow-up Method Options
export const FOLLOWUP_METHOD = [
  { label: "电话沟通", value: "电话" },
  { label: "现场拜访", value: "拜访" },
  { label: "邮件往来", value: "邮件" },
  { label: "会议沟通", value: "会议" },
  { label: "其他方式", value: "其他" },
] as const;

// Industry Options
export const INDUSTRY_OPTIONS = [
  { label: "IT", value: "IT" },
  { label: "金融", value: "金融" },
  { label: "制造", value: "制造" },
  { label: "零售", value: "零售" },
  { label: "医疗", value: "医疗" },
  { label: "教育", value: "教育" },
  { label: "其他", value: "其他" },
] as const;

// Base dictionary item type
interface DictItem {
  label: string;
  value: string;
}

interface ColoredDictItem extends DictItem {
  color: string;
}

interface ProbabilityDictItem extends DictItem {
  probability: number;
  color: string;
}

// Main dictionaries object for dynamic access
export const dictionaries = {
  customerStatus: CUSTOMER_STATUS as readonly ColoredDictItem[],
  opportunityStage: OPPORTUNITY_STAGE as readonly ProbabilityDictItem[],
  contractStatus: CONTRACT_STATUS as readonly ColoredDictItem[],
  customerScale: CUSTOMER_SCALE as readonly DictItem[],
  customerSource: CUSTOMER_SOURCE as readonly DictItem[],
  followupMethod: FOLLOWUP_METHOD as readonly DictItem[],
  industry: INDUSTRY_OPTIONS as readonly DictItem[],
} as const;

// Helper: get options for a dictionary
export function getDictOptions(dictId: string): readonly DictItem[] {
  return (dictionaries[dictId as keyof typeof dictionaries] || []) as readonly DictItem[];
}

// Helper: get label for a value
export function getDictLabel(dictId: string, value: string): string {
  const options = getDictOptions(dictId);
  return options.find(o => o.value === value)?.label || value;
}

// Helper: get color for a value (only works for status dictionaries)
export function getDictColor(dictId: string, value: string): string | undefined {
  const options = getDictOptions(dictId);
  const item = options.find(o => o.value === value);
  if (item && "color" in item) {
    return (item as ColoredDictItem).color;
  }
  return undefined;
}
