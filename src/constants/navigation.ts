export interface NavItem {
  id: string;
  label: string;
  path: string;
  iconName: string;
  badge?: string;
}

export const NAVIGATION_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', path: '/dashboard', iconName: 'LayoutDashboard' },
  { id: 'product-analysis', label: 'Product Analysis', path: '/product-analysis', iconName: 'ScanSearch' },
  { id: 'hs-code', label: 'HS Code Finder', path: '/hs-code', iconName: 'Binary' },
  { id: 'documentation', label: 'Documentation', path: '/documentation', iconName: 'FileText' },
  { id: 'compliance', label: 'Compliance Checker', path: '/compliance', iconName: 'ShieldCheck' },
  { id: 'market-intelligence', label: 'Market Intelligence', path: '/market-intelligence', iconName: 'LineChart' },
  { id: 'buyer-matching', label: 'Buyer Matching', path: '/buyer-matching', iconName: 'Users' },
  { id: 'trade-policy', label: 'Trade Policy Advisor', path: '/trade-policy', iconName: 'Scale' },
  { id: 'ai-consultant', label: 'AI Export Consultant', path: '/ai-consultant', iconName: 'Bot' },
  { id: 'my-exports', label: 'My Exports', path: '/my-exports', iconName: 'FolderKanban' },
  { id: 'shipment-tracking', label: 'Shipment Tracking', path: '/shipment-tracking', iconName: 'Ship' },
  { id: 'notifications', label: 'Notifications', path: '/notifications', iconName: 'Bell' },
  { id: 'settings', label: 'Settings', path: '/settings', iconName: 'Settings' },
  { id: 'profile', label: 'Profile', path: '/profile', iconName: 'User' },
];
