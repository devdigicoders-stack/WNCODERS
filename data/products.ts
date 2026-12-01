export interface ProductItem {
  id: string;
  title: string;
  category: string;
  filterGroup: string;
  image: string;
  shortDesc: string;
  highlights: string[];
  deployment: string;
}

export const productsList: ProductItem[] = [
  {
    id: 'hrms-software',
    title: 'HRMS Software',
    category: 'Software',
    filterGroup: 'ERP & HR',
    image: '/products/hrms-software.png',
    shortDesc:
      'Complete workforce management with Qatar WPS payroll compliance, biometric attendance, leave tracking, and employee self-service.',
    highlights: [
      'Automated Qatar WPS salary sheet & gratuity calculations',
      'Biometric & GPS mobile check-in / shift scheduling',
      'Leave approvals, visa & QID expiry alerts',
      'Employee & manager self-service portals (Arabic & English)',
    ],
    deployment: 'Cloud & On-Premise',
  },
  {
    id: 'crm-software',
    title: 'CRM Software',
    category: 'Software',
    filterGroup: 'Finance & Sales',
    image: '/products/crm-software.png',
    shortDesc:
      'Accelerate deal pipelines with automated lead capture, WhatsApp & email follow-ups, quotation tracking, and sales analytics.',
    highlights: [
      'Multi-stage visual sales pipeline & lead scoring',
      'Direct WhatsApp Business & email notification sync',
      'Automated quotations, invoices & follow-up reminders',
      'Role-based team performance dashboards',
    ],
    deployment: 'SaaS & Dedicated Cloud',
  },
  {
    id: 'erp-software',
    title: 'ERP Software',
    category: 'Software',
    filterGroup: 'ERP & HR',
    image: '/products/erp-software.svg',
    shortDesc:
      'Unified enterprise resource planning connecting procurement, multi-warehouse inventory, project costing, and accounting ledgers.',
    highlights: [
      'Multi-branch inventory, purchase orders & vendor tracking',
      'Integrated finance, ledger, P&L & balance sheet reporting',
      'Project budgeting, fleet & asset management modules',
      'Custom workflow approvals & audit trail logs',
    ],
    deployment: 'Enterprise Cloud / On-Premise',
  },
  {
    id: 'billing-software',
    title: 'Billing Software',
    category: 'Software',
    filterGroup: 'Finance & Sales',
    image: '/products/billing-software.svg',
    shortDesc:
      'Fast GST/VAT-ready invoicing, retail POS barcode billing, thermal receipt printing, and real-time stock synchronization.',
    highlights: [
      'Instant barcode POS checkout & thermal invoice printing',
      'Automated recurring billing, estimates & payment receipts',
      'Real-time inventory deduction & low-stock alerts',
      'Daily cash register, profit & tax summary reports',
    ],
    deployment: 'Web, Desktop & POS',
  },
  {
    id: 'blockchain-solutions',
    title: 'Blockchain Solutions',
    category: 'Software',
    filterGroup: 'Web3 & Network',
    image: '/products/blockchain-solutions.svg',
    shortDesc:
      'Secure smart contracts, custom token ecosystems, Web3 wallets, and tamper-proof enterprise supply-chain ledgers.',
    highlights: [
      'Audited Solidity smart contracts & DApp portals',
      'Private permissioned enterprise ledgers & verification',
      'Multi-chain wallet integration & escrow automation',
      'Real-time transaction explorer & security telemetry',
    ],
    deployment: 'Web3 & Private Nodes',
  },
  {
    id: 'mlm-solution',
    title: 'MLM Solution',
    category: 'Software',
    filterGroup: 'Web3 & Network',
    image: '/products/mlm-software.svg',
    shortDesc:
      'Scalable Binary, Matrix, Unilevel & Hybrid network compensation software with e-wallet, KYC verification, and payout automation.',
    highlights: [
      'Binary, Matrix, Unilevel & custom hybrid plan engines',
      'Real-time genealogy tree & downline commission calculator',
      'Integrated e-wallet, KYC approval & withdrawal logs',
      'E-commerce product repacking & distributor portal',
    ],
    deployment: 'High-Availability Cloud',
  },
];
