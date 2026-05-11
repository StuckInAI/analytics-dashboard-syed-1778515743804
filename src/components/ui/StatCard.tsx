import { TrendingUp, TrendingDown } from 'lucide-react';
import styles from '@/components/ui/StatCard.module.css';
import type { StatCard as StatCardType } from '@/types';

type StatCardProps = {
  card: StatCardType;
};

export default function StatCard({ card }: StatCardProps) {
  const isPositive = card.change >= 0;

  return (
    <div className={styles.card} data-color={card.color}>
      <div className={styles.top}>
        <span className={styles.title}>{card.title}</span>
        <span
          className={styles.change}
          data-positive={isPositive}
        >
          {isPositive ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
          {Math.abs(card.change)}%
        </span>
      </div>
      <div className={styles.value}>{card.value}</div>
      <div className={styles.changeLabel}>{card.changeLabel}</div>
    </div>
  );
}
