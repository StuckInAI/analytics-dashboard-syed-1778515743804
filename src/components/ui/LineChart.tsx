import styles from '@/components/ui/LineChart.module.css';
import type { ChartDataPoint } from '@/types';

type LineChartProps = {
  data: ChartDataPoint[];
  title: string;
};

export default function LineChart({ data, title }: LineChartProps) {
  const width = 400;
  const height = 160;
  const padding = { top: 10, right: 10, bottom: 24, left: 36 };
  const innerW = width - padding.left - padding.right;
  const innerH = height - padding.top - padding.bottom;

  const maxVal = Math.max(...data.map((d) => d.value), 1);
  const minVal = Math.min(...data.map((d) => d.value), 0);
  const range = maxVal - minVal || 1;

  const points = data.map((d, i) => {
    const x = padding.left + (i / (data.length - 1 || 1)) * innerW;
    const y = padding.top + (1 - (d.value - minVal) / range) * innerH;
    return { x, y, label: d.label, value: d.value };
  });

  const polyline = points.map((p) => `${p.x},${p.y}`).join(' ');
  const fillPath =
    points.length > 0
      ? `M${points[0].x},${padding.top + innerH} ` +
        points.map((p) => `L${p.x},${p.y}`).join(' ') +
        ` L${points[points.length - 1].x},${padding.top + innerH} Z`
      : '';

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((t) => ({
    y: padding.top + (1 - t) * innerH,
    label: Math.round(minVal + t * range).toLocaleString(),
  }));

  return (
    <div className={styles.wrapper}>
      <h3 className={styles.title}>{title}</h3>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className={styles.svg}
        preserveAspectRatio="none"
      >
        <defs>
          <linearGradient id="lineGrad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--color-accent)" stopOpacity="0.3" />
            <stop offset="100%" stopColor="var(--color-accent)" stopOpacity="0" />
          </linearGradient>
        </defs>

        {yTicks.map((tick) => (
          <g key={tick.label}>
            <line
              x1={padding.left}
              y1={tick.y}
              x2={padding.left + innerW}
              y2={tick.y}
              stroke="var(--color-border)"
              strokeWidth="1"
              strokeDasharray="4,4"
            />
            <text
              x={padding.left - 4}
              y={tick.y + 4}
              textAnchor="end"
              fill="var(--color-text-muted)"
              fontSize="9"
            >
              {tick.label}
            </text>
          </g>
        ))}

        {fillPath && <path d={fillPath} fill="url(#lineGrad)" />}
        <polyline
          points={polyline}
          fill="none"
          stroke="var(--color-accent)"
          strokeWidth="2"
          strokeLinejoin="round"
          strokeLinecap="round"
        />

        {points.map((p, i) => (
          <g key={i} className={styles.dotGroup}>
            <circle
              cx={p.x}
              cy={p.y}
              r="4"
              fill="var(--color-accent)"
              stroke="var(--color-surface)"
              strokeWidth="2"
            />
            <text
              x={p.x}
              y={height - 4}
              textAnchor="middle"
              fill="var(--color-text-muted)"
              fontSize="9"
            >
              {p.label}
            </text>
          </g>
        ))}
      </svg>
    </div>
  );
}
