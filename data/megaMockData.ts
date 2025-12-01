import { Job, Opportunity, Asset, Permit, Employee } from '../types';

export const KPIData = [
  { label: 'Revenue YTD', value: '$12.4M', trend: 'up', trendValue: '+14%' },
  { label: 'Active Rigs', value: '14', trend: 'neutral', trendValue: '0' },
  { label: 'LTI Free Days', value: '452', trend: 'up', trendValue: '+1' },
  { label: 'Win Rate', value: '68%', trend: 'down', trendValue: '-2%' },
];

export const RevenueData = [
  { month: 'Jan', actual: 850, budget: 800 },
  { month: 'Feb', actual: 920, budget: 850 },
  { month: 'Mar', actual: 880, budget: 900 },
  { month: 'Apr', actual: 1050, budget: 950 },
  { month: 'May', actual: 1200, budget: 1000 },
  { month: 'Jun', actual: 1150, budget: 1100 },
  { month: 'Jul', actual: 1300, budget: 1150 },
  { month: 'Aug', actual: 1250, budget: 1200 },
  { month: 'Sep', actual: 1400, budget: 1250 },
  { month: 'Oct', actual: 1350, budget: 1300 },
  { month: 'Nov', actual: 1500, budget: 1350 },
  { month: 'Dec', actual: 1600, budget: 1400 },
];

export const Jobs: Job[] = [
  {
    id: 'JOB-2024-001',
    client: 'Total Energies',
    logo: 'https://picsum.photos/40/40?random=1',
    status: 'Active',
    sqpStatus: 'Approved',
    riskLevel: 'High',
    assetMob: 'On-Site',
    crewMob: 'On-Site',
    serviceTicket: 'Open',
    invoicing: 'Pending',
    progress: 75,
    description: 'Akpo Deep Casing Run',
    location: 'OML 130',
  },
  {
    id: 'JOB-2024-002',
    client: 'Chevron',
    logo: 'https://picsum.photos/40/40?random=2',
    status: 'Active',
    sqpStatus: 'Approved',
    riskLevel: 'Medium',
    assetMob: 'In-Transit',
    crewMob: 'Traveling',
    serviceTicket: 'Open',
    invoicing: 'Pending',
    progress: 20,
    description: 'Agbami Phase 3 Drilling',
    location: 'OML 127',
  },
  {
    id: 'JOB-2024-003',
    client: 'ExxonMobil',
    logo: 'https://picsum.photos/40/40?random=3',
    status: 'Planning',
    sqpStatus: 'Draft',
    riskLevel: 'Low',
    assetMob: 'Ready',
    crewMob: 'Assigned',
    serviceTicket: 'Open',
    invoicing: 'Pending',
    progress: 0,
    description: 'Erha North Field Maintenance',
    location: 'OML 133',
  },
  {
    id: 'JOB-2024-004',
    client: 'Shell (SPDC)',
    logo: 'https://picsum.photos/40/40?random=4',
    status: 'Active',
    sqpStatus: 'Review',
    riskLevel: 'High',
    assetMob: 'Ready',
    crewMob: 'Assigned',
    serviceTicket: 'Open',
    invoicing: 'Pending',
    progress: 5,
    description: 'Bonga SW Well Intervention',
    location: 'OML 118',
  },
  {
    id: 'JOB-2024-005',
    client: 'Agip (NAOC)',
    logo: 'https://picsum.photos/40/40?random=5',
    status: 'Completed',
    sqpStatus: 'Approved',
    riskLevel: 'Medium',
    assetMob: 'Ready',
    crewMob: 'Ready',
    serviceTicket: 'Signed',
    invoicing: 'Sent',
    progress: 100,
    description: 'Brass Terminal Inspection',
    location: 'Brass',
  },
  {
    id: 'JOB-2024-006',
    client: 'Seplat',
    logo: 'https://picsum.photos/40/40?random=6',
    status: 'Active',
    sqpStatus: 'Approved',
    riskLevel: 'Low',
    assetMob: 'On-Site',
    crewMob: 'On-Site',
    serviceTicket: 'Open',
    invoicing: 'Pending',
    progress: 45,
    description: 'Sapele West Workover',
    location: 'OML 41',
  },
  {
    id: 'JOB-2024-007',
    client: 'Total Energies',
    logo: 'https://picsum.photos/40/40?random=1',
    status: 'Planning',
    sqpStatus: 'Review',
    riskLevel: 'High',
    assetMob: 'Maintenance',
    crewMob: 'Assigned',
    serviceTicket: 'Open',
    invoicing: 'Pending',
    progress: 0,
    description: 'Egina South Exploration',
    location: 'OML 130',
  },
];

export const Opportunities: Opportunity[] = [
  { id: 'OPP-101', title: 'Deepwater Horizon Re-entry', client: 'BP', value: 1200000, currency: 'USD', probability: 20, status: 'Lead', nextAction: 'Initial call', dueDate: '2024-06-15' },
  { id: 'OPP-102', title: 'Akpo West Completion', client: 'Total', value: 450000, currency: 'USD', probability: 80, status: 'Contract Won', nextAction: 'Mobilize', dueDate: '2024-05-20' },
  { id: 'OPP-103', title: 'Bonga Main Maintenance', client: 'Shell', value: 320000, currency: 'USD', probability: 60, status: 'Tender Submitted', nextAction: 'Tech Defense', dueDate: '2024-06-01' },
  { id: 'OPP-104', title: 'OML 127 Slickline', client: 'Chevron', value: 150000, currency: 'USD', probability: 40, status: 'Opportunity', nextAction: 'Send Quote', dueDate: '2024-06-10' },
  { id: 'OPP-105', title: 'Usan FPSO Retrofit', client: 'Exxon', value: 2100000, currency: 'USD', probability: 90, status: 'Negotiation', nextAction: 'Final Sign-off', dueDate: '2024-05-25' },
  { id: 'OPP-106', title: 'Escravos Pipeline Pigging', client: 'Chevron', value: 85000, currency: 'USD', probability: 10, status: 'Lost', nextAction: 'Archive', dueDate: '2024-04-10' },
];

export const Assets: Asset[] = [
  { id: 'AST-001', name: 'Hydraulic Jar 6-1/2"', serialNumber: 'HJ-9982', category: 'Fishing Tools', location: 'Port Harcourt', calibrationDate: '2024-06-01', status: 'Available' },
  { id: 'AST-002', name: 'Downhole Motor 4-3/4"', serialNumber: 'DM-2211', category: 'Drilling Tools', location: 'Rig 9', calibrationDate: '2024-12-15', status: 'Deployed' },
  { id: 'AST-003', name: 'Stabilizer 12-1/4"', serialNumber: 'ST-3344', category: 'BHA', location: 'Lagos Base', calibrationDate: '2024-05-20', status: 'Available' },
  { id: 'AST-004', name: 'MWD Pulse Unit', serialNumber: 'MWD-777', category: 'Electronics', location: 'Warri', calibrationDate: '2024-05-10', status: 'Maintenance' },
  { id: 'AST-005', name: 'LWD Density Tool', serialNumber: 'LWD-888', category: 'Electronics', location: 'Rig 14', calibrationDate: '2023-11-01', status: 'Deployed' }, // Expired
  { id: 'AST-006', name: 'Overshot 8-1/8"', serialNumber: 'OS-112', category: 'Fishing Tools', location: 'Port Harcourt', calibrationDate: '2024-08-15', status: 'Available' },
  { id: 'AST-007', name: 'Casing Scraper 9-5/8"', serialNumber: 'CS-999', category: 'Wellbore Clean', location: 'Lagos Base', calibrationDate: '2024-05-28', status: 'Available' },
];

export const Permits: Permit[] = [
  { id: 'PTW-9921', type: 'Hot Work', location: 'Main Workshop - Bay 2', expiresAt: new Date(Date.now() + 4 * 3600 * 1000).toISOString(), risk: 'High', holder: 'J. Smith' },
  { id: 'PTW-9922', type: 'Confined Space', location: 'Rig 9 - Mud Tank', expiresAt: new Date(Date.now() + 2 * 3600 * 1000).toISOString(), risk: 'High', holder: 'A. Musa' },
  { id: 'PTW-9924', type: 'Electrical Isolation', location: 'Generator House', expiresAt: new Date(Date.now() + 12 * 3600 * 1000).toISOString(), risk: 'Medium', holder: 'P. Okon' },
  { id: 'PTW-9925', type: 'Lifting Ops', location: 'Jetty 4', expiresAt: new Date(Date.now() + 24 * 3600 * 1000).toISOString(), risk: 'Medium', holder: 'T. Silva' },
];

export const Employees: Employee[] = [
  { id: 'EMP-001', name: 'John Doe', role: 'Field Specialist', avatar: 'https://picsum.photos/40/40?random=10', certs: { bosiet: '2024-12-01', huet: '2024-12-01', iwcf: '2025-01-15', medical: '2024-06-15' } },
  { id: 'EMP-002', name: 'Sarah Connor', role: 'Rig Manager', avatar: 'https://picsum.photos/40/40?random=11', certs: { bosiet: '2023-05-01', huet: '2023-05-01', iwcf: '2024-08-20', medical: '2024-09-01' } }, // BOSIET Expired
  { id: 'EMP-003', name: 'Michael Chen', role: 'Maintenance Lead', avatar: 'https://picsum.photos/40/40?random=12', certs: { bosiet: '2024-05-20', huet: '2024-05-20', iwcf: '2025-03-10', medical: '2025-01-01' } }, // Expiring soon
  { id: 'EMP-004', name: 'Emeka Ojukwu', role: 'HSE Officer', avatar: 'https://picsum.photos/40/40?random=13', certs: { bosiet: '2025-06-01', huet: '2025-06-01', iwcf: 'N/A', medical: '2024-11-15' } },
  { id: 'EMP-005', name: 'David Miller', role: 'Toolpusher', avatar: 'https://picsum.photos/40/40?random=14', certs: { bosiet: '2024-08-01', huet: '2024-08-01', iwcf: '2024-05-18', medical: '2024-10-10' } }, // IWCF Critical
];