import StatCard from '@/components/ui/StatCard';
import BarChart from '@/components/ui/BarChart';
import LineChart from '@/components/ui/LineChart';
import ActivityFeed from '@/components/ui/ActivityFeed';
import DonutChart from '@/components/ui/DonutChart';
import styles from '@/pages/DashboardPage.module.css';
import type { StatCard as StatCardType, ActivityItem, ChartDataPoint } from '@/types';

const statCards: StatCardType[] = [
  { id: '1', title: 'Total Revenue', value: '$84,254', change: 12.5, changeLabel: 'vs last month', color: 'accent' },
  { id: '2', title: 'Active Users', value: '12,847', change: 8.2, changeLabel: 'vs last month', color: 'success' },
  { id: '3', title: 'New Orders', value: '3,291', change: -2.4, changeLabel: 'vs last month', color: 'warning' },
  { id: '4', title: 'Churn Rate', value: '1.8%', change: -0.5, changeLabel: 'vs last month', color: 'danger' },
];

const revenueData: ChartDataPoint[] = [
  { label: 'Jan', value: 42000 },
  { label: 'Feb', value: 58000 },
  { label: 'Mar', value: 51000 },
  { label: 'Apr', value: 67000 },
  { label: 'May', value: 73000 },
  { label: 'Jun', value: 68000 },
  { label: 'Jul', value: 84000 },
];

const visitorsData: ChartDataPoint[] = [
  { label: 'Mon', value: 4200 },
  { label: 'Tue', value: 5800 },
  { label: 'Wed', value: 5100 },
  { label: 'Thu', value: 7200 },
  { label: 'Fri', value: 6800 },
  { label: 'Sat', value: 3900 },
  { label: 'Sun', value: 3200 },
];

const activityItems: ActivityItem[] = [
  { id: '1', user: 'Alice Johnson', action: 'placed a new order #4821', time: '2m ago', type: 'success' },
  { id: '2', user: 'Bob Smith', action: 'upgraded to Pro plan', time: '15m ago', type: 'info' },
  { id: '3', user: 'Carol White', action: 'submitted a support ticket', time: '32m ago', type: 'warning' },
  { id: '4', user: 'David Lee', action: 'cancelled their subscription', time: '1h ago', type: 'danger' },
  { id: '5', user: 'Emma Wilson', action: 'completed onboarding', time: '2h ago', type: 'success' },
  { id: '6', user: 'Frank Brown', action: 'updated payment method', time: '3h ago', type: 'info' },
];

const trafficSources = [
  { label: 'Organic', value: 42, color: 'var(--color-accent)' },
  { label: 'Direct', value: 28, color: 'var(--color-success)' },
  { label: 'Referral', value: 18, color: 'var(--color-warning)' },
  { label: 'Social', value: 12, color: 'var(--color-info)' },
];

export default function DashboardPage() {
  return (
    <div className={styles.page}>
      <div className={styles.statsGrid}>
        {statCards.map((card) => (
          <StatCard key={card.id} card={card} />
        ))}
      </div>

      <div className={styles.chartsRow}>
        <div className={styles.chartWide}>
          <LineChart data={revenueData} title="Revenue Over Time" />
        </div>
        <div className={styles.chartNarrow}>
          <DonutChart
            segments={trafficSources}
            title="Traffic Sources"
            centerLabel="100%"
          />
        </div>
      </div>

      <div className={styles.chartsRow}>
        <div className={styles.chartMid}>
          <BarChart data={visitorsData} title="Weekly Visitors" />
        </div>
        <div className={styles.chartMid}>
          <ActivityFeed items={activityItems} title="Recent Activity" />
        </div>
      </div>
    </div>
  );
}
