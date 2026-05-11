import styles from '@/components/ui/DonutChart.module.css';

type DonutSegment = {
  label: string;
  value: number;
  color: string;
};

type DonutChartProps = {
  segments: DonutSegment[];
  title: string;
  centerLabel?: string;
};

export default function DonutChart({ segments, title, centerLabel }: DonutChartProps) {
  const total = segments.reduce((s, seg) => s + seg.value, 0);
  const radius = 60;
  const cx = 80;
  const cy = 80;
  const strokeWidth = 22;

  let cumulativeAngle = -90;

  const arcs = segments.map((seg) => {
    const angle = (seg.value / (total || 1)) * 360;
    const startAngle = cumulativeAngle;
    const endAngle = cumulativeAngle + angle;
    cumulativeAngle += angle;

    const startRad = (startAngle * Math.PI) / 180;
    const endRad = (endAngle * Math.PI) / 180;
    const x1 = cx + radius * Math.cos(startRad);
    const y1 = cy + radius * Math.sin(startRad);
    const x2 = cx + radius * Math.cos(endRad);
    const y2 = cy + radius * Math.sin(endRad);
    const largeArc = angle > 180 ? 1 : 0;

    const d = `M${x1},${y1} A${radius},${radius} 0 ${largeArc},1 ${x2},${y2}`;
    return { ...seg, d, angle };
  });

  return (
    <div className={styles.wrapper}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.inner}>
        <svg viewBox="0 0 160 160" className={styles.svg}>
          {arcs.map((arc) => (
            <path
              key={arc.label}
              d={arc.d}
              fill="none"
              stroke={arc.color}
              strokeWidth={strokeWidth}
              strokeLinecap="butt"
            />
          ))}
          {centerLabel && (
            <>
              <text
                x={cx}
                y={cy - 4}
                textAnchor="middle"
                fill="var(--color-text-primary)"
                fontSize="18"
                fontWeight="700"
              >
                {centerLabel}
              </text>
              <text
                x={cx}
                y={cy + 14}
                textAnchor="middle"
                fill="var(--color-text-muted)"
                fontSize="10"
              >
                Total
              </text>
            </>
          )}
        </svg>
        <div className={styles.legend}>
          {segments.map((seg) => (
            <div key={seg.label} className={styles.legendItem}>
              <span className={styles.legendDot} style={{ background: seg.color }} />
              <span className={styles.legendLabel}>{seg.label}</span>
              <span className={styles.legendValue}>
                {total > 0 ? Math.round((seg.value / total) * 100) : 0}%
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
