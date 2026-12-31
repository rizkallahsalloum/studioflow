import { describe, it, expect } from 'vitest';
import { cloneSeed, reduceStudio, pendingReviews, activeProjects, blockedTasks, milestoneProgress, milestonesDueSoon, projectStatusCounts, dateLabel } from '../src/domain/logic';
import {gaugeArc,projectGaugeSegments} from '../src/domain/gauge-geometry';

describe('StudioFlow domain and synthetic data', () => {
  it('has stable initial metrics grounded in synthetic data', () => {
    const s=cloneSeed();
    expect(activeProjects(s)).toHaveLength(8);
    expect(pendingReviews(s)).toHaveLength(3);
    expect(blockedTasks(s)).toHaveLength(2);
    expect(milestonesDueSoon(s)).toBe(4);
    expect(milestoneProgress(s,'northstar')).toBe(60);
  });
  it('approves one version without marking a project delivered', () => {
    const s=reduceStudio(cloneSeed(),{type:'review/approve',id:'northstar-brand-guidelines-v2'});
    expect(s.reviews.find(r=>r.id==='northstar-brand-guidelines-v2')?.status).toBe('approved');
    expect(s.reviews.find(r=>r.id==='northstar-logo-kit-v1')?.status).toBe('approved');
    expect(s.projects.find(p=>p.id==='northstar')?.status).toBe('active');
    expect(s.tasks.find(t=>t.id==='task2')?.status).toBe('todo');
  });
  it('requires actionable feedback before requesting changes', () => {
    expect(()=>reduceStudio(cloneSeed(),{type:'review/request-changes',id:'northstar-brand-guidelines-v2',feedback:'no'})).toThrow(/at least 8/);
  });
  it('creates one follow-up task and retains review history', () => {
    const s=reduceStudio(cloneSeed(),{type:'review/request-changes',id:'northstar-brand-guidelines-v2',feedback:'Please revise the logo sizing in section two.'});
    expect(s.tasks.find(t=>t.originatingReviewId==='northstar-brand-guidelines-v2')).toBeDefined();
    expect(s.reviews.find(r=>r.id==='northstar-brand-guidelines-v2')?.status).toBe('changes_requested');
    expect(s.tasks.find(t=>t.id==='task2')?.status).toBe('blocked');
    expect(s.activities[0].title).toMatch(/changes requested/);
  });
  it('prevents duplicate decisions on an already resolved version', () => {
    const s=reduceStudio(cloneSeed(),{type:'review/approve',id:'northstar-brand-guidelines-v2'});
    expect(()=>reduceStudio(s,{type:'review/request-changes',id:'northstar-brand-guidelines-v2',feedback:'Please revise the icons'})).toThrow(/already been reviewed/);
  });
  it('prevents blocked tasks from being silently completed', () => {
    const s=cloneSeed();
    const changed=reduceStudio(s,{type:'task/toggle',id:'task2'});
    expect(changed.tasks.find(t=>t.id==='task2')?.status).toBe('blocked');
  });
  it('toggles a non-blocked task through completed and todo', () => {
    const one=reduceStudio(cloneSeed(),{type:'task/toggle',id:'task1'});
    expect(one.tasks.find(t=>t.id==='task1')?.status).toBe('done');
    const two=reduceStudio(one,{type:'task/toggle',id:'task1'});
    expect(two.tasks.find(t=>t.id==='task1')?.status).toBe('todo');
  });
  it('creates a new synthetic project with validated names', () => {
    const original=cloneSeed();
    const created=reduceStudio(original,{type:'project/create',name:'Demo Identity',client:'Example Client'});
    expect(created.projects).toHaveLength(original.projects.length+1);
    expect(original.projects).toHaveLength(8);
    expect(()=>reduceStudio(original,{type:'project/create',name:'X',client:''})).toThrow();
  });
  it('resets every change', () => {
    const s=reduceStudio(cloneSeed(),{type:'review/approve',id:'northstar-brand-guidelines-v2'});
    const reset=reduceStudio(s,{type:'demo/reset'});
    expect(reset.reviews.find(r=>r.id==='northstar-brand-guidelines-v2')?.status).toBe('pending');
  });
});

describe('StudioFlow v2 additional demo actions', () => {
  it('adds a new task to an existing project without affecting existing tasks', () => {
    const initial=cloneSeed();
    const next=reduceStudio(initial,{type:'task/create',title:'Prepare bilingual assets',projectId:'northstar'});
    expect(next.tasks).toHaveLength(initial.tasks.length+1);
    expect(next.tasks.at(-1)?.title).toBe('Prepare bilingual assets');
    expect(initial.tasks).toHaveLength(6);
  });
  it('rejects tasks with unknown projects or short titles', () => {
    expect(()=>reduceStudio(cloneSeed(),{type:'task/create',title:'X',projectId:'northstar'})).toThrow();
    expect(()=>reduceStudio(cloneSeed(),{type:'task/create',title:'Valid title',projectId:'unknown'})).toThrow();
  });
  it('adds dated milestones while keeping existing milestones stable', () => {
    const initial=cloneSeed();
    const next=reduceStudio(initial,{type:'milestone/create',title:'Final client presentation',projectId:'northstar',dueDate:'2026-12-02'});
    expect(next.milestones).toHaveLength(initial.milestones.length+1);
    expect(next.milestones.at(-1)?.status).toBe('upcoming');
    expect(initial.milestones).toHaveLength(8);
  });
  it('rejects malformed milestone dates and unknown projects', () => {
    expect(()=>reduceStudio(cloneSeed(),{type:'milestone/create',title:'Complete stage',projectId:'northstar',dueDate:'tomorrow'})).toThrow();
    expect(()=>reduceStudio(cloneSeed(),{type:'milestone/create',title:'Complete stage',projectId:'invalid',dueDate:'2026-12-03'})).toThrow();
  });
});


describe('Overview charts: status counting and upper semicircle', () => {
  it('counts the eight tracked demo projects once each', () => {
    const state=cloneSeed();
    const projects=activeProjects(state);
    const counts=projectStatusCounts(projects);
    expect(counts).toEqual({onTrack:6,inReview:1,atRisk:1,onHold:0});
    expect(Object.values(counts).reduce((a,b)=>a+b,0)).toBe(projects.length);
  });
  it('prioritizes at-risk status over in-review so no project is counted twice', () => {
    const projects=activeProjects(cloneSeed());
    const firstRisk=projects.find(p=>p.status==='at-risk');
    expect(firstRisk).toBeDefined();
    const changed=projects.map(p=>p.id===firstRisk?.id?{...p,health:'in-review' as const}:p);
    const counts=projectStatusCounts(changed);
    expect(Object.values(counts).reduce((a,b)=>a+b,0)).toBe(changed.length);
  });
  it('draws the top arc with the correct sweep and count-proportional sections', () => {
    expect(gaugeArc(180,0)).toMatch(/A 92 92 0 0 1 /);
    const {segments,total}=projectGaugeSegments({onTrack:6,inReview:1,atRisk:1,onHold:0});
    expect(total).toBe(8);
    expect(segments[0].from-segments[0].to).toBeCloseTo(132.6,3);
    expect(segments[1].value).toBe(1);
    expect(segments[2].value).toBe(1);
    expect(segments[3].value).toBe(0);
  });
});


describe('Locale-aware date labels', () => {
  it('uses English month names when locale is en, regardless of document language', () => {
    expect(dateLabel('2026-11-20', 'en')).toMatch(/Nov/);
    expect(dateLabel('2026-11-20', 'en')).not.toMatch(/[\u0600-\u06FF]/);
  });
  it('uses Arabic month names only when locale is ar', () => {
    expect(dateLabel('2026-11-20', 'ar')).toMatch(/[\u0600-\u06FF]/);
    expect(dateLabel('2026-11-20', 'ar')).not.toMatch(/Nov/);
  });
  it('has a deterministic English default for server-side rendering', () => {
    expect(dateLabel('2026-11-20')).toBe(dateLabel('2026-11-20', 'en'));
  });
});
