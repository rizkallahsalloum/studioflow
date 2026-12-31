import { DEMO_DATE, seedState } from './fixtures';
import type { Project, Review, StudioAction, StudioState, Task } from './types';

export const cloneSeed = (): StudioState => structuredClone(seedState);
export const pendingReviews = (state: StudioState) => state.reviews.filter(r => r.status === 'pending');
export const activeProjects = (state: StudioState) => state.projects.filter(p => p.status !== 'completed');

/** One project can contribute to exactly one status segment. Completed projects are not tracked here. */
export function projectStatusCounts(projects: Project[]) {
  return projects.reduce((counts, project) => {
    if (project.status === 'completed') return counts;
    if (project.status === 'at-risk') counts.atRisk++;
    else if (project.health === 'in-review') counts.inReview++;
    else counts.onTrack++;
    return counts;
  }, {onTrack:0, inReview:0, atRisk:0, onHold:0});
}

export const blockedTasks = (state: StudioState) => state.tasks.filter(t => t.status === 'blocked');
export const milestoneProgress = (state: StudioState, projectId: string): number => {
  const ms = state.milestones.filter(m => m.projectId === projectId);
  return ms.length ? Math.round(ms.filter(m => m.status === 'done').length / ms.length * 100) : 0;
};
/**
 * Date-only fixture labels must be formatted from the React locale state, not
 * document.documentElement.lang. Effects update <html lang> after rendering,
 * so reading the DOM during render can show Arabic dates in English UI (or vice versa).
 * This pure function also renders consistently during SSR and hydration.
 */
export const dateLabel = (date: string, locale: 'en' | 'ar' = 'en'): string => {
  const formatterLocale = locale === 'ar' ? 'ar-EG' : 'en-US';
  return new Intl.DateTimeFormat(formatterLocale, {
    month: 'short', day: 'numeric', timeZone: 'UTC'
  }).format(new Date(`${date}T12:00:00Z`));
};
export const projectFor = (state: StudioState, id: string) => state.projects.find(p => p.id === id);
export const reviewFor = (state: StudioState, id: string) => state.reviews.find(r => r.id === id);

const assertPending = (reviews: Review[], id: string) => {
  const review = reviews.find(r => r.id === id);
  if (!review) throw new Error('Review was not found.');
  if (review.status !== 'pending') throw new Error('This version has already been reviewed.');
  return review;
};

/** Pure state transition. Approval never completes a project or marks a deliverable delivered. */
export function reduceStudio(state: StudioState, action: StudioAction): StudioState {
  if (action.type === 'demo/reset') return cloneSeed();
  if (action.type === 'review/approve' || action.type === 'review/request-changes') {
    const review = assertPending(state.reviews, action.id);
    if (action.type === 'review/request-changes' && action.feedback.trim().length < 8) {
      throw new Error('Please provide at least 8 characters of actionable feedback.');
    }
    const approved = action.type === 'review/approve';
    const activities = [{id:`activity-${review.id}-${approved?'approved':'changes'}`,projectId:review.projectId,
      title:`${review.title} V${review.version} ${approved?'approved':'changes requested'}`,at:`${DEMO_DATE}T14:00:00`}, ...state.activities];
    const followup: Task = {id:`followup-${review.id}`,projectId:review.projectId,title:`Address feedback on ${review.title} V${review.version}`,assignee: 'Alex Sullivan', dueDate:'2026-11-23', status:'todo',originatingReviewId:review.id};
    return {
      ...state,
      reviews:state.reviews.map(r=>r.id===review.id ? {...r,status: approved ? 'approved' : 'changes_requested',feedback:(action.feedback??'').trim(), decidedAt:DEMO_DATE} : r),
      activities,
      tasks: [
        ...(approved || state.tasks.some(t=>t.originatingReviewId===review.id) ? [] : [followup]),
        ...state.tasks.map(t => approved && t.dependsOnReviewId===review.id && t.status==='blocked' ? {...t,status:'todo' as const} : t)
      ]
    };
  }
  if (action.type === 'task/toggle') {
    return { ...state, tasks: state.tasks.map(t => t.id === action.id && t.status!=='blocked' ? {...t,status:t.status === 'done' ? 'todo' : 'done'} : t) };
  }
  if (action.type === 'task/create') {
    if (action.title.trim().length < 3 || !state.projects.some(p => p.id === action.projectId)) throw new Error('Valid task title and project are required.');
    const id = `task-custom-${state.tasks.length + 1}`;
    return {...state, tasks:[...state.tasks,{id,projectId:action.projectId,title:action.title.trim(),assignee:'Alex Sullivan',dueDate:'2026-12-31',status:'todo'}]};
  }
  if (action.type === 'milestone/create') {
    if (action.title.trim().length < 3 || !state.projects.some(p => p.id === action.projectId) || !/^\d{4}-\d{2}-\d{2}$/.test(action.dueDate)) throw new Error('Valid milestone details are required.');
    const id = `milestone-custom-${state.milestones.length+1}`;
    return {...state,milestones:[...state.milestones,{id,projectId:action.projectId,title:action.title.trim(),dueDate:action.dueDate,status:'upcoming'}]};
  }
  if (action.type === 'project/create') {
    const name = action.name.trim(), client = action.client.trim();
    if (name.length < 3 || client.length < 2) throw new Error('Provide a project name and client.');
    const id = `project-${state.projects.length+1}`;
    return {...state, projects:[...state.projects, {id, slug:id, name, client, description:'New project', code:`SF-${String(state.projects.length+1).padStart(4,'0')}`,owner:'Alex Sullivan',dueDate:'2026-12-31',status:'active',completedMilestones:0,totalMilestones:0,summary:'Define the brief, milestones and deliverables.'}]};
  }
  return state;
}

export function milestonesDueSoon(state: StudioState): number {
  // Inclusive Nov 18–25 for the static demo; do not count completed milestones.
  const start = new Date(`${DEMO_DATE}T00:00:00Z`).valueOf();
  const end = start + 7*86400000;
  return state.milestones.filter(m => m.status !== 'done' && new Date(`${m.dueDate}T00:00:00Z`).valueOf() >= start && new Date(`${m.dueDate}T00:00:00Z`).valueOf() <= end).length;
}
