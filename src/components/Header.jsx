import styles from '../styles/Header.module.css';

export default function Header({ progress, doneCount, totalTopics }) {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <h1 className={styles.title}>📘 The Software Engineer's Starter Bible</h1>
        <p className={styles.subtitle}>Your complete roadmap from zero to job-ready</p>
        <div className={styles.progressRow}>
          <div className={styles.progressTrack}>
            <div className={styles.progressFill} style={{ width: `${progress}%` }} />
          </div>
          <span className={styles.progressLabel}>
            {doneCount}/{totalTopics} · {progress}%
          </span>
        </div>
      </div>
    </header>
  );
}