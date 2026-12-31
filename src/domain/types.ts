export type ProjectStatus = 'active' | 'at-risk' | 'completed';
export type ReviewStatus = 'pending' | 'changes_requested' | 'approved';
export type TaskStatus = 'todo' | 'in_progress' | 'blocked' | 'done';
export type Tone = 'neutral' | 'success' | 'warning' | 'danger' | 'info';

export interface Project {
  id: string;
  slug: string;
  name: string;
  client: string;
  description: string;
  code: string;
  owner: string;
  dueDate: string;
  status: ProjectStatus;
  health?: 'on-track' | 'in-review';
  completedMilestones: number;
  totalMilestones: number;
  summary: string;
}
export interface Task {
  id: string;
  projectId: string;
  title: string;
  assignee: string;
  dueDate: string;
  status: TaskStatus;
  originatingReviewId?: string;
  dependsOnReviewId?: string;
}
export interface Milestone {
  id: string;
  projectId: string;
  title: string;
  dueDate: string;
  status: 'done' | 'pending' | 'upcoming';
  reviewId?: string;
}
export interface Review {
  id: string;
  projectId: string;
  title: string;
  version: number;
  fileName: string;
  fileSize: string;
  reviewer: string;
  requestedBy: string;
  sentAt: string;
  dueDate: string;
  status: ReviewStatus;
  feedback: string;
  decidedAt?: string;
}
export interface Activity {
  id: string;
  projectId: string;
  title: string;
  at: string;
}
export interface StudioState {
  projects: Project[];
  reviews: Review[];
  tasks: Task[];
  milestones: Milestone[];
  activities: Activity[];
}
export type StudioAction =
  | { type: 'review/approve'; id: string; feedback?: string }
  | { type: 'review/request-changes'; id: string; feedback: string }
  | { type: 'task/toggle'; id: string }
  | { type: 'task/create'; title: string; projectId: string }
  | { type: 'milestone/create'; title: string; projectId: string; dueDate: string }
  | { type: 'project/create'; name: string; client: string }
  | { type: 'demo/reset' };
