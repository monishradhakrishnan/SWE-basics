import { useState } from 'react';
import styles from '../styles/TopicCard.module.css';

export default function TopicCard({ topic, index, phase, done, onClick }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      className={styles.card}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        background: done ? `${phase.color}0d` : '#fff',
        border: `1px solid ${hovered || done ? phase.color + (done ? '55' : '') : '#e5e7eb'}`,
        boxShadow: hovered ? `0 2px 10px ${phase.color}22` : '0 1px 3px rgba(0,0,0,0.04)',
      }}
    >
      <div className={styles.left}>
        <div
          className={styles.num}
          style={{
            background: done ? phase.color : `${phase.color}18`,
            color: done ? '#fff' : phase.color,
          }}
        >
          {done ? '✓' : index + 1}
        </div>
        <div>
          <div className={styles.title} style={{ color: done ? phase.color : '#111827' }}>
            {topic.title}
          </div>
          <div className={styles.sub}>Click to read chapter</div>
        </div>
      </div>
      <span className={styles.arrow}>›</span>
    </div>
  );
}