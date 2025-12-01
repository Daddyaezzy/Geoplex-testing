export interface Job {
  id: string;
  client: string;
  logo: string;
  status: 'Active' | 'Planning' | 'Completed';
  sqpStatus: 'Draft' | 'Review' | 'Approved';
  riskLevel: 'Low' | 'Medium' | 'High';
  assetMob: 'Ready' | 'In-Transit' | 'On-Site' | 'Maintenance';
  crewMob: 'Assigned' | 'Traveling' | 'On-Site' | 'Ready';
  serviceTicket: 'Open' | 'Signed' | 'Rejected';
  invoicing: 'Pending' | 'Sent' | 'Paid';
  progress: number;
  description: string;
  location: string;
}

export interface Opportunity {
  id: string;
  title: string;
  client: string;
  value: number;
  currency: string;
  probability: number;
  status: 'Lead' | 'Opportunity' | 'Tender Submitted' | 'Negotiation' | 'Contract Won' | 'Lost';
  nextAction: string;
  dueDate: string;
}

export interface Asset {
  id: string;
  serialNumber: string;
  name: string;
  category: string;
  location: string;
  calibrationDate: string; // ISO date string
  status: 'Available' | 'Deployed' | 'Maintenance';
}

export interface Permit {
  id: string;
  type: string;
  location: string;
  expiresAt: string; // ISO date string
  risk: 'High' | 'Medium' | 'Low';
  holder: string;
}

export interface Employee {
  id: string;
  name: string;
  role: string;
  avatar: string;
  certs: {
    bosiet: string; // ISO date
    huet: string; // ISO date
    iwcf: string; // ISO date
    medical: string; // ISO date
  };
}

export interface Metric {
  label: string;
  value: string;
  trend: 'up' | 'down' | 'neutral';
  trendValue?: string;
}