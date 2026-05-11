import styles from '@/components/ui/BarChart.module.css';
import type { ChartDataPoint } from '@/types';

type BarChartProps = {
  data: ChartDataPoint[];
  title: string;
  color?: string;
};

export default function BarChart({ data, title, color = 'var(--color-accent)' }: BarChartProps) {
  const maxValue = Math.max(...data.map((d) => d.value));

  return (
    <div className={styles.wrapper}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.chart}>
        {data.map((point) => {
          const height = maxValue > 0 ? (point.value / maxValue) * 100 : 0;
          return (
            <div key={point.label} className={styles.barGroup}>
              <div className={styles.barTrack}>
                <div
                  className={styles.bar}
                  style={{ height: `${height}%`, background: color }}
                >
                  <span className={styles.tooltip}>{point.value.toLocaleString()}</span>
                </div>
              </div>
              <span className={styles.barLabel}>{point.label}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}
