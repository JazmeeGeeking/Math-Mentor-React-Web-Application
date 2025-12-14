export type Topic = {
  id: string;
  title: string;
  description: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced' | string;
  focus: string[];
  completion: number;
  streak: number;
};

export type Drill = {
  id: string;
  topic: string;
  skill: string;
  estMinutes: number;
  difficulty: string;
};

export type Activity = {
  id: string;
  label: string;
  timeAgo: string;
  delta: string;
};

export type Meta = {
  weeklyMinutes: number;
  accuracy: number;
  streak: number;
  mastery: number;
};

export type DashboardData = {
  meta: Meta;
  topics: Topic[];
  drills: Drill[];
  activities: Activity[];
};
