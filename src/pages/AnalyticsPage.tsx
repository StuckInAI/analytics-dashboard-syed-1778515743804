import BarChart from '@/components/ui/BarChart';
import LineChart from '@/components/ui/LineChart';
import styles from '@/pages/AnalyticsPage.module.css';
import type { ChartDataPoint } from '@/types';

const pageViewsData: ChartDataPoint[] = [
  { label: 'Jan', value: 120000 },
  { label: 'Feb', value: 145000 },
  { label: 'Mar', value: 132000 },
  { label: 'Apr', value: 165000 },
  { label: 'May', value: 178000 },
  { label: 'Jun', value: 159000 },
  { label: 'Jul', value: 192000 },
];

const bounceRateData: ChartDataPoint[] = [
  { label: 'Jan', value: 42 },
  { label: 'Feb', value: 38 },
  { label: 'Mar', value: 45 },
  { label: 'Apr', value: 35 },
  { label: 'May', value: 30 },
  { label: 'Jun', value: 33 },
  { label: 'Jul', value: 28 },
];

const sessionData: ChartDataPoint[] = [
  { label: 'Mon', value: 8400 },
  { label: 'Tue', value: 9200 },
  { label: 'Wed', value: 7800 },
  { label: 'Thu', value: 11000 },
  { label: 'Fri', value: 10500 },
  { label: 'Sat', value: 6200 },
  { label: 'Sun', value: 5400 },
];

const deviceData: ChartDataPoint[] = [
  { label: 'Desktop', value: 58 },
  { label: 'Mobile', value: 35 },
  { label: 'Tablet', value: 7 },
];

type MetricRow = {
  metric: string;
  thisMonth: string;
  lastMonth: string;
  change: string;
  positive: boolean;
};

const tableData: MetricRow[] = [
  { metric: 'Page Views', thisMonth: '192,847', lastMonth: '159,234', change: '+21.1%', positive: true },
  { metric: 'Unique Visitors', thisMonth: '84,291', lastMonth: '77,532', change: '+8.7%', positive: true },
  { metric: 'Avg. Session Duration', thisMonth: '4m 32s', lastMonth: '3m 58s', change: '+14.3%', positive: true },
  { metric: 'Bounce Rate', thisMonth: '28.4%', lastMonth: '33.1%', change: '-4.7%', positive: true },
  { metric: 'Conversion Rate', thisMonth: '3.2%', lastMonth: '2.8%', change: '+14.3%', positive: true },
  { metric: 'Revenue per Visit', thisMonth: '$2.14', lastMonth: '$1.92', change: '+11.5%', positive: true },
];

export default function AnalyticsPage() {
  return (
    <div className={styles.page}>
      <div className={styles.chartsGrid}>
        <div className={styles.chartFull}>
          <LineChart data={pageViewsData} title="Page Views" />
        </div>
        <div className={styles.chartHalf}>
          <BarChart data={bounceRateData} title="Bounce Rate (%)" color="var(--color-warning)" />
        </div>
        <div className={styles.chartHalf}>
          <BarChart data={sessionData} title="Sessions per Day" color="var(--color-success)" />
        </div>
        <div className={styles.chartHalf}>
          <BarChart data={deviceData} title="Device Breakdown (%)" color="var(--color-info)" />
        </div>
        <div className={styles.tableCard}>
          <h3 className={styles.tableTitle}>Key Metrics Comparison</h3>
          <table className={styles.table}>
            <thead>
              <tr>
                <th>Metric</th>
                <th>This Month</th>
                <th>Last Month</th>
                <th>Change</th>
              </tr>
            </thead>
            <tbody>
              {tableData.map((row) => (
                <tr key={row.metric}>
                  <td>{row.metric}</td>
                  <td>{row.thisMonth}</td>
                  <td className={styles.muted}>{row.lastMonth}</td>
                  <td>
                    <span
                      className={styles.changeTag}
                      data-positive={row.positive}
                    >
                      {row.change}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
