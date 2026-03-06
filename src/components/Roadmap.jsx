import PhaseCard from './PhaseCard';

export default function Roadmap({ phases, completed, onOpenTopic }) {
  return (
    <div>
      {phases.map(phase => (
        <PhaseCard
          key={phase.id}
          phase={phase}
          completed={completed}
          onOpenTopic={onOpenTopic}
        />
      ))}
    </div>
  );
}