import TopicCard from './TopicCard';
import styles from '../styles/PhaseCard.module.css';

export default function PhaseCard({ phase, completed, onOpenTopic }) {
  const phaseDone = phase.topics.filter((_, ti) => completed[`${phase.id}-${ti}`]).length;

  return (
    <div className={styles.phase}>
      <div className={styles.phaseHeader}>
        <div
          className={styles.phaseIcon}
          style={{ background: `${phase.color}18`, border: `2px solid ${phase.color}40` }}
        >
          {phase.icon}
        </div>
        <div>
          <div className={styles.phaseMeta}>
            <span className={styles.phaseLabel}>Phase {phase.id}</span>
            <span className={styles.phaseBadge} style={{ color: phase.color, background: `${phase.color}15` }}>
              {phaseDone}/{phase.topics.length} done
            </span>
          </div>
          <h2 className={styles.phaseTitle}>{phase.title}</h2>
        </div>
      </div>

      <div className={styles.topicList} style={{ borderColor: `${phase.color}30` }}>
        {phase.topics.map((topic, ti) => (
          <TopicCard
            key={ti}
            topic={topic}
            index={ti}
            phase={phase}
            done={!!completed[`${phase.id}-${ti}`]}
            onClick={() => onOpenTopic(phase, ti)}
          />
        ))}
      </div>
    </div>
  );
}