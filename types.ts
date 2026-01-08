
export enum ModuleType {
  DASHBOARD = 'Dashboard',
  FINANCE = 'Finance',
  HCM = 'HCM',
  SUPPLY_CHAIN = 'Supply Chain',
  MANUFACTURING = 'Manufacturing',
  CRM = 'CRM',
  PROJECTS = 'Projects',
  ANALYTICS = 'Analytics',
  DOCUMENTS = 'Documents',
  COMPLIANCE = 'Compliance'
}

export interface KPI {
  label: string;
  value: string | number;
  change: number;
  trend: 'up' | 'down' | 'neutral';
}

export interface ERPData {
  revenue: number[];
  expenses: number[];
  employees: number;
  inventoryValue: number;
  openTickets: number;
  activeProjects: number;
}

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system';
  content: string;
}
