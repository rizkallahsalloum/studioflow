import type { StudioState } from './types';

// Stable synthetic case-study data. No healthcare, client, or production records.
export const DEMO_DATE = '2026-11-18';
export const seedState: StudioState = {
  projects: [
    { id:'northstar', slug:'northstar-brand-identity',name:'Northstar Brand Identity',client:'Northstar Studio',description:'Brand system redesign', code:'NS-2048',owner:'Alex Sullivan',dueDate:'2026-11-27',status:'active',health:'in-review',completedMilestones:3,totalMilestones:5,summary:'Building a more confident identity for Northstar.' },
    { id:'atlas', slug:'atlas-website-redesign',name:'Atlas Website Redesign',client:'Atlas Group',description:'Website redesign & launch',code:'AT-1037',owner:'Alex Sullivan',dueDate:'2026-11-25',status:'at-risk',completedMilestones:2,totalMilestones:5,summary:'A streamlined experience across desktop and mobile.' },
    { id:'forma', slug:'forma-campaign',name:'Forma Campaign',client:'Forma',description:'Campaign creative direction',code:'FO-2026',owner:'Sam Rivera',dueDate:'2026-12-04',status:'active',health:'on-track',completedMilestones:4,totalMilestones:5,summary:'Campaign visuals ready for a coordinated launch.' },
    { id:'meridian', slug:'meridian-design-system',name:'Meridian Design System',client:'Meridian Lab',description:'Reusable UI foundations',code:'ME-1024',owner:'Alex Sullivan',dueDate:'2026-12-12',status:'active',completedMilestones:2,totalMilestones:4,summary:'A scalable design language for the Meridian product suite.' },
    { id:'arc', slug:'arc-brand-refresh',name:'Arc Brand Refresh',client:'Arc Ventures',description:'Brand refresh',code:'AR-2050',owner:'Sam Rivera',dueDate:'2026-12-19',status:'active',completedMilestones:1,totalMilestones:3,summary:'Clearer brand positioning and guidelines.' },
    { id:'meridian-audit', slug:'meridian-ux-audit',name:'Meridian UX Audit',client:'Meridian Lab',description:'Product usability audit',code:'ME-1134',owner:'Alex Sullivan',dueDate:'2026-12-18',status:'active',completedMilestones:0,totalMilestones:3,summary:'Evidence-led improvements across key product journeys.' },
    { id:'arc-campaign', slug:'arc-campaign-launch',name:'Arc Campaign Launch',client:'Arc Ventures',description:'Campaign landing page',code:'AR-2051',owner:'Sam Rivera',dueDate:'2026-12-20',status:'active',completedMilestones:0,totalMilestones:3,summary:'A unified launch experience.' },
    { id:'northstar-microsite', slug:'northstar-microsite',name:'Northstar Microsite',client:'Northstar Studio',description:'Brand microsite',code:'NS-2052',owner:'Alex Sullivan',dueDate:'2027-01-08',status:'active',completedMilestones:0,totalMilestones:3,summary:'Applying the new brand identity across digital touchpoints.' }
  ],
  reviews: [
    { id:'northstar-brand-guidelines-v2',projectId:'northstar',title:'Brand Guidelines',version:2,fileName:'Northstar_Brand_Guidelines_v2.pdf',fileSize:'8.4 MB',reviewer:'Maya Chen',requestedBy:'Alex Sullivan',sentAt:'2026-11-16',dueDate:'2026-11-20',status:'pending',feedback:'' },
    { id:'atlas-web-ui-v4',projectId:'atlas',title:'Atlas Web UI',version:4,fileName:'Atlas_Web_UI_v4.pdf',fileSize:'12.2 MB',reviewer:'Jordan Lee',requestedBy:'Alex Sullivan',sentAt:'2026-11-17',dueDate:'2026-11-21',status:'pending',feedback:'' },
    { id:'forma-creative-v1',projectId:'forma',title:'Forma Creative',version:1,fileName:'Forma_Creative_v1.pdf',fileSize:'6.6 MB',reviewer:'Avery Kim',requestedBy:'Sam Rivera',sentAt:'2026-11-17',dueDate:'2026-11-22',status:'pending',feedback:'' },
    { id:'northstar-logo-kit-v1',projectId:'northstar',title:'Northstar Logo Kit',version:1,fileName:'Northstar_Logos_v1.zip',fileSize:'3.2 MB',reviewer:'Maya Chen',requestedBy:'Alex Sullivan',sentAt:'2026-11-10',dueDate:'2026-11-13',status:'approved',feedback:'Approved for handoff.',decidedAt:'2026-11-12' },
    { id:'atlas-sitemap-v2',projectId:'atlas',title:'Atlas Sitemap',version:2,fileName:'Atlas_Sitemap_v2.pdf',fileSize:'1.1 MB',reviewer:'Jordan Lee',requestedBy:'Alex Sullivan',sentAt:'2026-11-10',dueDate:'2026-11-14',status:'changes_requested',feedback:'Simplify the primary navigation.',decidedAt:'2026-11-13' }
  ],
  tasks: [
    {id:'task1',projectId:'northstar',title:'Integrate client feedback into guidelines',assignee:'Alex Sullivan',dueDate:'2026-11-21',status:'todo'},
    {id:'task2',projectId:'northstar',title:'Prepare final handoff package',assignee:'Sam Rivera',dueDate:'2026-11-27',status:'blocked',dependsOnReviewId:'northstar-brand-guidelines-v2'},
    {id:'task3',projectId:'atlas',title:'Revise website hero layouts',assignee:'Alex Sullivan',dueDate:'2026-11-20',status:'in_progress'},
    {id:'task4',projectId:'atlas',title:'Confirm content handoff',assignee:'Sam Rivera',dueDate:'2026-11-24',status:'blocked'},
    {id:'task5',projectId:'forma',title:'Package campaign assets',assignee:'Sam Rivera',dueDate:'2026-11-25',status:'done'},
    {id:'task6',projectId:'meridian',title:'Document button variants',assignee:'Alex Sullivan',dueDate:'2026-11-28',status:'in_progress'}
  ],
  milestones: [
    {id:'m1',projectId:'northstar',title:'Discovery & research',dueDate:'2026-10-10',status:'done'},
    {id:'m2',projectId:'northstar',title:'Visual directions',dueDate:'2026-10-28',status:'done'},
    {id:'m3',projectId:'northstar',title:'Identity design',dueDate:'2026-11-10',status:'done'},
    {id:'m4',projectId:'northstar',title:'Brand guidelines approval',dueDate:'2026-11-20',status:'pending',reviewId:'northstar-brand-guidelines-v2'},
    {id:'m5',projectId:'northstar',title:'Final handoff',dueDate:'2026-11-27',status:'upcoming'},
    {id:'m6',projectId:'atlas',title:'Launch alignment',dueDate:'2026-11-19',status:'pending'},
    {id:'m7',projectId:'atlas',title:'Website launch',dueDate:'2026-11-25',status:'upcoming'},
    {id:'m8',projectId:'forma',title:'Client kickoff',dueDate:'2026-11-19',status:'pending'}
  ],
  activities: [
    {id:'a1',projectId:'northstar',title:'New comment on Brand Guidelines V2',at:'2026-11-18T09:42:00'},
    {id:'a2',projectId:'atlas',title:'Atlas milestone moved to Nov 25',at:'2026-11-17T16:30:00'},
    {id:'a3',projectId:'forma',title:'Forma approved creative direction',at:'2026-11-16T11:15:00'}
  ]
};
