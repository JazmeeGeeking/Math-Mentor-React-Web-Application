const express = require('express');
const cors = require('cors');

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

const dashboard = {
  meta: {
    weeklyMinutes: 215,
    accuracy: 92,
    streak: 12,
    mastery: 68
  },
  topics: [
    {
      id: 'algebra',
      title: 'Algebra Foundations',
      description: 'Linear equations, inequalities, and graphing.',
      level: 'Intermediate',
      focus: ['Equations', 'Functions'],
      completion: 72,
      streak: 5
    },
    {
      id: 'geometry',
      title: 'Geometry & Shapes',
      description: 'Angles, triangles, circles, and transformations.',
      level: 'Beginner',
      focus: ['Angles', 'Area', 'Symmetry'],
      completion: 45,
      streak: 3
    },
    {
      id: 'calculus',
      title: 'Calculus Prep',
      description: 'Limits, derivatives, and intro integrals.',
      level: 'Advanced',
      focus: ['Limits', 'Derivatives'],
      completion: 28,
      streak: 2
    },
    {
      id: 'statistics',
      title: 'Statistics & Probability',
      description: 'Descriptive stats and basic probability.',
      level: 'Intermediate',
      focus: ['Probability', 'Data'],
      completion: 54,
      streak: 4
    }
  ],
  drills: [
    { id: 'drill-1', topic: 'Algebra', skill: 'Solve for x', estMinutes: 10, difficulty: 'Adaptive' },
    { id: 'drill-2', topic: 'Geometry', skill: 'Triangle similarity', estMinutes: 8, difficulty: 'Intermediate' },
    { id: 'drill-3', topic: 'Statistics', skill: 'Mean & variance', estMinutes: 12, difficulty: 'Adaptive' }
  ],
  activities: [
    { id: 'a1', label: 'Finished Algebra checkpoint quiz', timeAgo: '2h ago', delta: '+8 pts' },
    { id: 'a2', label: 'Reviewed Geometry transformations', timeAgo: '6h ago', delta: '+12 pts' },
    { id: 'a3', label: 'Streak maintained for Statistics', timeAgo: '1d ago', delta: '+1 day' }
  ]
};

app.get('/api/dashboard', (_req, res) => {
  res.json(dashboard);
});

app.post('/api/attempt', (req, res) => {
  const { topicId, score = 0, total = 10 } = req.body || {};
  const percent = total ? Math.round((score / total) * 100) : 0;

  dashboard.meta.mastery = Math.min(100, Math.round((dashboard.meta.mastery + percent) / 2));
  dashboard.meta.accuracy = Math.min(100, Math.round((dashboard.meta.accuracy + percent) / 2));
  dashboard.meta.weeklyMinutes += Math.max(5, Math.round(total / 2));
  dashboard.meta.streak += 1;

  const topic = dashboard.topics.find((t) => t.id === topicId);
  if (topic) {
    topic.completion = Math.min(100, topic.completion + 5);
    topic.streak += 1;
  }

  dashboard.activities.unshift({
    id: `a${Date.now()}`,
    label: `Recorded practice for ${topicId || 'general math'}`,
    timeAgo: 'just now',
    delta: `+${percent} pts`
  });

  res.json({
    message: 'Attempt recorded',
    meta: dashboard.meta,
    topics: dashboard.topics,
    activities: dashboard.activities.slice(0, 6)
  });
});

app.use((_req, res) => {
  res.status(404).json({ message: 'Not found' });
});

app.listen(PORT, () => {
  console.log(`Math Edu API running on http://localhost:${PORT}`);
});
