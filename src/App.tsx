import { useCallback, useEffect, useState } from 'react';
import { fetchDashboard, mockDashboard, recordAttempt } from './api/dashboard';
import type { DashboardData, Drill, Topic } from './types';
import './App.css';

function StatChip({ label, value, accent }: { label: string; value: string; accent?: boolean }) {
  return (
    <div className={`stat-chip ${accent ? 'accent' : ''}`}>
      <div className="stat-value">{value}</div>
      <div className="stat-label">{label}</div>
    </div>
  );
}

function TopicCard({ topic, onPractice }: { topic: Topic; onPractice: (topic: Topic) => void }) {
  return (
    <div className="card topic-card">
      <div className="card-header">
        <div>
          <p className="eyebrow">{topic.level}</p>
          <h3>{topic.title}</h3>
        </div>
        <span className="badge">Streak {topic.streak}d</span>
      </div>
      <p className="muted">{topic.description}</p>
      <div className="pill-row">
        {topic.focus.map((f) => (
          <span key={f} className="pill">
            {f}
          </span>
        ))}
      </div>
      <div className="progress">
        <div className="progress-bar" style={{ width: `${topic.completion}%` }} />
      </div>
      <div className="progress-meta">
        <span>Completion</span>
        <span>{topic.completion}%</span>
      </div>
      <button className="ghost-btn" onClick={() => onPractice(topic)}>
        Continue practice
      </button>
    </div>
  );
}

function DrillCard({ drill, onStart }: { drill: Drill; onStart: (drill: Drill) => void }) {
  return (
    <div className="card drill-card">
      <div className="card-header">
        <div>
          <p className="eyebrow">{drill.topic}</p>
          <h4>{drill.skill}</h4>
        </div>
        <span className="badge subtle">{drill.difficulty}</span>
      </div>
      <p className="muted">Estimated {drill.estMinutes} min</p>
      <button className="primary-btn" onClick={() => onStart(drill)}>
        Start drill
      </button>
    </div>
  );
}

function ActivityItem({ activity }: { activity: DashboardData['activities'][number] }) {
  return (
    <div className="activity">
      <div>
        <p className="activity-label">{activity.label}</p>
        <p className="muted small">{activity.timeAgo}</p>
      </div>
      <span className="delta">{activity.delta}</span>
    </div>
  );
}

const warmupSuggestions = ['Fractions', 'Linear functions', 'Shapes', 'Data', 'Angles', 'Probability'];

function App() {
  const [data, setData] = useState<DashboardData>(mockDashboard);
  const [loading, setLoading] = useState<boolean>(true);
  const [toast, setToast] = useState<string>('');

  const applyServerData = useCallback((payload: Partial<DashboardData>) => {
    setData((prev) => ({
      ...prev,
      meta: payload.meta ?? prev.meta,
      topics: payload.topics ?? prev.topics,
      drills: payload.drills ?? prev.drills,
      activities: payload.activities ?? prev.activities
    }));
  }, []);

  const showToast = useCallback((message: string) => {
    setToast(message);
    setTimeout(() => setToast(''), 2200);
  }, []);

  const addActivity = useCallback(
    (label: string, delta = '+pts') => {
      setData((prev) => ({
        ...prev,
        activities: [
          { id: `a-${Date.now()}`, label, timeAgo: 'just now', delta },
          ...prev.activities
        ].slice(0, 8)
      }));
      showToast(label);
    },
    [showToast]
  );

  const topicIdFromLabel = useCallback(
    (label: string) =>
      data.topics.find((t) => t.id === label || t.title.toLowerCase().includes(label.toLowerCase()))?.id ||
      label.toLowerCase().replace(/\s+/g, '-'),
    [data.topics]
  );

  const handleAttempt = useCallback(
    async ({ topicId, score = 8, total = 10, label, delta }: { topicId?: string; score?: number; total?: number; label: string; delta?: string }) => {
      addActivity(label, delta ?? `+${score} pts`);
      try {
        const res = await recordAttempt({ topicId, score, total });
        applyServerData(res);
      } catch (err) {
        console.warn('Attempt fell back to mock', err);
      }
    },
    [addActivity, applyServerData]
  );

  const handleStartDrill = useCallback(
    (drill: Drill) => {
      const topicId = topicIdFromLabel(drill.topic);
      handleAttempt({ topicId, score: Math.min(10, drill.estMinutes), total: 12, label: `Started ${drill.skill}`, delta: `+${drill.estMinutes}m` });
    },
    [handleAttempt, topicIdFromLabel]
  );

  const handleContinueTopic = useCallback(
    (topic: Topic) => {
      handleAttempt({ topicId: topic.id, score: 9, total: 10, label: `Continued ${topic.title}`, delta: '+10 pts' });
    },
    [handleAttempt]
  );

  const handleQuickQuiz = useCallback(() => {
    handleAttempt({ label: 'Launched quick quiz', score: 8, total: 10, topicId: 'diagnostic' });
  }, [handleAttempt]);

  const handlePlan = useCallback(() => {
    addActivity('Generated personalized plan', '+5 pts');
    showToast('Plan readysee Focus topics');
  }, [addActivity, showToast]);

  const handleCustomSet = useCallback(() => {
    handleAttempt({ label: 'Created custom practice set', score: 7, total: 10, topicId: 'custom-set' });
  }, [handleAttempt]);

  const handleWarmup = useCallback(() => {
    const pick = warmupSuggestions.sort(() => 0.5 - Math.random()).slice(0, 3);
    setData((prev) => ({
      ...prev,
      drills: pick.map((p, idx) => ({
        id: `warmup-${idx}`,
        topic: p,
        skill: `${p} warm-up`,
        estMinutes: 8,
        difficulty: 'Adaptive'
      }))
    }));
    addActivity('Generated warm-up set', '+6 pts');
  }, [addActivity]);

  const handleJoinSession = useCallback(() => {
    addActivity('Joined live coaching session', '+12 pts');
    showToast('Joined live session');
  }, [addActivity, showToast]);

  const handleShare = useCallback(() => {
    addActivity('Shared progress report', '+3 pts');
    showToast('Progress shared');
  }, [addActivity, showToast]);

  useEffect(() => {
    fetchDashboard()
      .then((res) => {
        applyServerData(res);
      })
      .finally(() => setLoading(false));
  }, [applyServerData]);

  return (
    <div className="page">
      <header className="topbar">
        <div className="brand">Math Mentor</div>
        <nav className="nav">
          <a href="#topics">Topics</a>
          <a href="#practice">Practice</a>
          <a href="#activity">Activity</a>
        </nav>
        <button className="primary-btn" onClick={handleJoinSession}>
          Join Session
        </button>
      </header>

      <main className="content">
        <section className="hero">
          <div>
            <p className="eyebrow">Personalized learning</p>
            <h1>Build math mastery with guided practice.</h1>
            <p className="muted">
              Adaptive drills, targeted topics, and real-time feedback to help students stay confident and ready for tests.
            </p>
            <div className="hero-actions">
              <button className="primary-btn" onClick={handleQuickQuiz}>
                Start a quick quiz
              </button>
              <button className="ghost-btn" onClick={() => document.getElementById('topics')?.scrollIntoView({ behavior: 'smooth' })}>
                Browse topics
              </button>
            </div>
            <div className="stat-row">
              <StatChip label="Mastery score" value={`${data.meta.mastery}%`} accent />
              <StatChip label="Weekly minutes" value={`${data.meta.weeklyMinutes}m`} />
              <StatChip label="Accuracy" value={`${data.meta.accuracy}%`} />
              <StatChip label="Streak" value={`${data.meta.streak} days`} />
            </div>
          </div>
        </section>

        <section id="topics" className="grid two-col">
          <div className="section-header">
            <div>
              <p className="eyebrow">Roadmap</p>
              <h2>Focus topics</h2>
            </div>
            <button className="text-btn" onClick={handlePlan}>
              View curriculum 
            </button>
          </div>
          <div className="card topic-summary">
            <h3>Learning plan</h3>
            <p className="muted">
              Stay on track with checkpoints, mixed practice, and targeted remediation for weaker areas.
            </p>
            <ul className="plan-list">
              <li> Diagnose skills with a 10-minute warmup</li>
              <li> 3 targeted drills per day with adaptive difficulty</li>
              <li> Weekly review to lock in gains</li>
            </ul>
            <button className="primary-btn" onClick={handlePlan}>
              Generate plan
            </button>
          </div>
          <div className="topic-grid">
            {data.topics.map((topic) => (
              <TopicCard key={topic.id} topic={topic} onPractice={handleContinueTopic} />
            ))}
          </div>
        </section>

        <section id="practice" className="grid two-col practice">
          <div>
            <div className="section-header">
              <div>
                <p className="eyebrow">Quick practice</p>
                <h2>Drills tailored to you</h2>
              </div>
              <button className="text-btn" onClick={handleCustomSet}>
                Create custom set 
              </button>
            </div>
            <div className="drill-grid">
              {data.drills.map((drill) => (
                <DrillCard key={drill.id} drill={drill} onStart={handleStartDrill} />
              ))}
            </div>
          </div>
          <div className="card practice-card">
            <h3>Warm-up generator</h3>
            <p className="muted">Pick a focus and get 8 smart questions to start your session.</p>
            <div className="pill-row">
              {warmupSuggestions.slice(0, 4).map((p) => (
                <span key={p} className="pill">
                  {p}
                </span>
              ))}
            </div>
            <button className="primary-btn" onClick={handleWarmup}>
              Generate warm-up
            </button>
            <div className="tip">
              <strong>Tip:</strong> Short bursts (812 mins) improve retention by 40%.
            </div>
          </div>
        </section>

        <section id="activity" className="grid two-col">
          <div>
            <div className="section-header">
              <div>
                <p className="eyebrow">Activity</p>
                <h2>Progress pulse</h2>
              </div>
              <span className="badge subtle">Live</span>
            </div>
            <div className="card activity-card">
              {data.activities.map((activity) => (
                <ActivityItem key={activity.id} activity={activity} />
              ))}
            </div>
          </div>
          <div className="card summary-card">
            <h3>Coaching notes</h3>
            <ul className="plan-list">
              <li>Accuracy is strong; push difficulty for Algebra.</li>
              <li>Keep streak aliveschedule a 15 min review tomorrow.</li>
              <li>Target Geometry angles to lift mastery another +5%.</li>
            </ul>
            <button className="ghost-btn" onClick={handleShare}>
              Share progress
            </button>
          </div>
        </section>
      </main>
      {loading && <div className="loading">Loading dashboard...</div>}
      {toast && <div className="toast">{toast}</div>}
    </div>
  );
}

export default App;
