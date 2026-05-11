export type NavItem = {
  label: string;
  path: string;
  icon: string;
};

export type StatCard = {
  id: string;
  title: string;
  value: string;
  change: number;
  changeLabel: string;
  color: 'accent' | 'success' | 'warning' | 'danger' | 'info';
};

export type User = {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'active' | 'inactive' | 'pending';
  joinDate: string;
  avatar: string;
};

export type ActivityItem = {
  id: string;
  user: string;
  action: string;
  time: string;
  type: 'success' | 'warning' | 'info' | 'danger';
};

export type ChartDataPoint = {
  label: string;
  value: number;
  secondary?: number;
};
