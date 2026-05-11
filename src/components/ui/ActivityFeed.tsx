import styles from '@/components/ui/ActivityFeed.module.css';
import type { ActivityItem } from '@/types';

type ActivityFeedProps = {
  items: ActivityItem[];
  title: string;
};

export default function ActivityFeed({ items, title }: ActivityFeedProps) {
  return (
    <div className={styles.wrapper}>
      <h3 className={styles.title}>{title}</h3>
      <div className={styles.list}>
        {items.map((item) => (
          <div key={item.id} className={styles.item}>
            <div className={styles.dot} data-type={item.type} />
            <div className={styles.body}>
              <span className={styles.user}>{item.user}</span>
              <span className={styles.action}> {item.action}</span>
            </div>
            <span className={styles.time}>{item.time}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
