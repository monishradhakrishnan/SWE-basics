import styles from '../styles/Chapter.module.css';

const renderContent = (blocks) =>
  blocks.map((b, i) => {
    if (b.type === 'text')
      return <p key={i} className={styles.text}>{b.text}</p>;
    if (b.type === 'heading')
      return <p key={i} className={styles.heading}>{b.text}</p>;
    if (b.type === 'bullet')
      return (
        <div key={i} className={styles.bullet}>
          <span className={styles.dot}>•</span>
          <span><strong>{b.label}:</strong> {b.text}</span>
        </div>
      );
    if (b.type === 'code')
      return <pre key={i} className={styles.code}>{b.text}</pre>;
    if (b.type === 'tip')
      return (
        <div key={i} className={styles.tip}>
          <span>💡</span>
          <span>{b.text}</span>
        </div>
      );
    return null;
  });

export default function Chapter({
  phase, topicIndex, phases, completed,
  onToggleComplete, onBack, onNextTopic, onNextPhase
}) {
  const topic = phase.topics[topicIndex];
  const key = `${phase.id}-${topicIndex}`;
  const done = !!completed[key];
  const hasNextTopic = topicIndex < phase.topics.length - 1;
  const hasNextPhase = phases.indexOf(phase) < phases.length - 1;

  return (
    <div>
      <button className={styles.backBtn} onClick={onBack}>← Back to Roadmap</button>

      <div className={styles.meta}>
        <span>{phase.icon}</span>
        <span className={styles.phaseTag} style={{ color: phase.color }}>{phase.title}</span>
      </div>

      <h2 className={styles.title}>{topic.title}</h2>

      <div className={styles.content}>
        {renderContent(topic.content)}
      </div>

      <div className={styles.actions}>
        <button
          className={styles.completeBtn}
          style={{ background: done ? '#10b981' : phase.color, boxShadow: `0 2px 8px ${phase.color}44` }}
          onClick={() => onToggleComplete(phase.id, topicIndex)}
        >
          {done ? '✓ Completed!' : 'Mark as Complete'}
        </button>

        {hasNextTopic && (
          <button className={styles.nextBtn} onClick={onNextTopic}>
            Next Topic →
          </button>
        )}

        {!hasNextTopic && hasNextPhase && (
          <button className={styles.nextBtn} onClick={onNextPhase}>
            Next Phase →
          </button>
        )}
      </div>
    </div>
  );
}