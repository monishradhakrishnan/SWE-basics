import { useState } from 'react';
import { phases } from './data/phases';
import Header from './components/Header';
import Roadmap from './components/Roadmap';
import Chapter from './components/Chapter';

export default function App() {
  const [activePhase, setActivePhase] = useState(null);
  const [activeTopic, setActiveTopic] = useState(null);
  const [completed, setCompleted] = useState({});

  const totalTopics = phases.reduce((s, p) => s + p.topics.length, 0);
  const doneCount = Object.values(completed).filter(Boolean).length;
  const progress = Math.round((doneCount / totalTopics) * 100);

  const toggleComplete = (phaseId, ti) => {
    const k = `${phaseId}-${ti}`;
    setCompleted(prev => ({ ...prev, [k]: !prev[k] }));
  };

  const openTopic = (phase, ti) => {
    setActivePhase(phase);
    setActiveTopic(ti);
  };

  const closeTopic = () => {
    setActivePhase(null);
    setActiveTopic(null);
  };

  const goNextTopic = () => {
    if (activeTopic < activePhase.topics.length - 1) {
      setActiveTopic(activeTopic + 1);
    }
  };

  const goNextPhase = () => {
    const idx = phases.indexOf(activePhase);
    if (idx < phases.length - 1) {
      setActivePhase(phases[idx + 1]);
      setActiveTopic(0);
    }
  };

  return (
    <div>
      <Header progress={progress} doneCount={doneCount} totalTopics={totalTopics} />
      <main style={{ maxWidth: 860, margin: '0 auto', padding: '32px 20px' }}>
        {!activePhase ? (
          <Roadmap
            phases={phases}
            completed={completed}
            onOpenTopic={openTopic}
          />
        ) : (
          <Chapter
            phase={activePhase}
            topicIndex={activeTopic}
            phases={phases}
            completed={completed}
            onToggleComplete={toggleComplete}
            onBack={closeTopic}
            onNextTopic={goNextTopic}
            onNextPhase={goNextPhase}
          />
        )}
      </main>
    </div>
  );
}