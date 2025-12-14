import type { DashboardData } from '../types';

const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:4000';

export const mockDashboard: DashboardData = {
  meta: {
    weeklyMinutes: 180,
    accuracy: 88,
    streak: 9,
    mastery: 61
  },
  topics: [
    {
      id: 'algebra',
      title: 'Algebra Foundations',
      description: 'Linear equations, inequalities, and graphing.',
      level: 'Intermediate',
      focus: ['Equations', 'Functions'],
      completion: 70,
      streak: 5
    },
    {
      id: 'geometry',
      title: 'Geometry & Shapes',
      description: 'Angles, triangles, circles, and transformations.',
      level: 'Beginner',
      focus: ['Angles', 'Area', 'Symmetry'],
      completion: 42,
      streak: 3
    },
    {
      id: 'calculus',
      title: 'Calculus Prep',
      description: 'Limits, derivatives, and intro integrals.',
      level: 'Advanced',
      focus: ['Limits', 'Derivatives'],
      completion: 24,
      streak: 2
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

export async function fetchDashboard(): Promise<DashboardData> {
  try {
    const res = await fetch(`${API_URL}/api/dashboard`);
    if (!res.ok) {
      throw new Error(`API error: ${res.status}`);
    }
    return await res.json();
  } catch (error) {
    // Fallback to mock data so UI still works without backend running
    console.warn('Falling back to mock dashboard data', error);
    return mockDashboard;
  }
}

export async function recordAttempt(payload: { topicId?: string; score?: number; total?: number }): Promise<DashboardData> {
  const body = JSON.stringify(payload);
  try {
    const res = await fetch(`${API_URL}/api/attempt`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body
    });
    if (!res.ok) {
      throw new Error(`API error: ${res.status}`);
    }
    return (await res.json()) as DashboardData;
  } catch (error) {
    console.warn('Falling back to mock attempt', error);
    const clone: DashboardData = JSON.parse(JSON.stringify(mockDashboard));
    const percent = payload.total ? Math.round(((payload.score ?? 0) / payload.total) * 100) : 0;
    clone.meta.mastery = Math.min(100, Math.round((clone.meta.mastery + percent) / 2));
    clone.meta.accuracy = Math.min(100, Math.round((clone.meta.accuracy + percent) / 2));
    clone.meta.weeklyMinutes += Math.max(5, Math.round((payload.total ?? 10) / 2));
    clone.meta.streak += 1;
    if (payload.topicId) {
      const topic = clone.topics.find((t) => t.id === payload.topicId || t.title.toLowerCase().includes(payload.topicId ?? ''));
      if (topic) {
        topic.completion = Math.min(100, topic.completion + 5);
        topic.streak += 1;
      }
    }
    clone.activities.unshift({
      id: `a-${Date.now()}`,
      label: `Recorded practice for ${payload.topicId ?? 'math'}`,
      timeAgo: 'just now',
      delta: `+${percent} pts`
    });
    return clone;
  }
}
