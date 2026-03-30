// Customer Type
export interface Customer {
  id: string;
  name: string;
  industry: string;
  scale: string;
  status: string;
  source: string;
  contactName: string;
  contactPhone: string;
  contactEmail: string;
  address: string;
  salesperson: string;
  salespersonName?: string;
  createdAt: string;
  updatedAt: string;
}

// Salesperson Type
export interface Salesperson {
  id: string;
  name: string;
  employeeNo: string;
  department: string;
  position: string;
  phone: string;
  email: string;
  joinDate: string;
  status: string;
  createdAt: string;
}

// Sales Opportunity Type
export interface Opportunity {
  id: string;
  name: string;
  customer: string;
  customerName?: string;
  salesperson: string;
  salespersonName?: string;
  status: string;
  amount: number;
  expectedCloseDate: string;
  actualCloseDate?: string;
  source: string;
  product: string;
  description: string;
  createdAt: string;
  updatedAt: string;
}

// Follow-up Record Type
export interface Followup {
  id: string;
  customer: string;
  customerName?: string;
  opportunity?: string;
  opportunityName?: string;
  salesperson: string;
  salespersonName?: string;
  type: string;
  content: string;
  nextPlan: string;
  attendees: string;
  createdAt: string;
}

// Contract Type
export interface Contract {
  id: string;
  name: string;
  customer: string;
  customerName?: string;
  salesperson: string;
  salespersonName?: string;
  status: string;
  amount: number;
  signDate: string;
  startDate: string;
  endDate: string;
  paymentStatus: string;
  paymentAmount: number;
  description: string;
  createdAt: string;
}
