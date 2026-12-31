'use client';
import Link from 'next/link';
import { FileText, FolderKanban, Clock, CheckCheck, TriangleAlert, type LucideIcon } from 'lucide-react';
import Image from 'next/image';
import type { ButtonHTMLAttributes, PropsWithChildren } from 'react';
import type { Tone, Project, Review, Task } from '@/domain/types';
import { dateLabel, milestoneProgress } from '@/domain/logic';
import { useStudio, useStudioTheme } from '@/domain/demo-store';
import styles from './primitives.module.scss';

type ButtonProps = PropsWithChildren<ButtonHTMLAttributes<HTMLButtonElement> & {variant?:'primary'|'secondary'|'outline'|'danger';full?:boolean;href?:string}>;
export function Button({children,variant='primary',full=false,href,className='',...rest}:ButtonProps) {
  const classes=[styles.button,styles[`button--${variant}`],full&&styles['button--full'],className].filter(Boolean).join(' ');
  if(href) return <Link href={href} className={classes}>{children}</Link>;
  return <button type="button" {...rest} className={classes}>{children}</button>;
}
export function Badge({tone='neutral',children}:PropsWithChildren<{tone?:Tone}>) {return <span className={`${styles.badge} ${styles[`badge--${tone}`]}`}>{children}</span>;}
export function Card({children,className=''}:PropsWithChildren<{className?:string}>) {return <section className={`${styles.card} ${className}`}>{children}</section>;}
export function SectionHeader({title,action,href}: {title:string;action?:string;href?:string}) {return <div className={styles.card__title}><h2>{title}</h2>{action&&href&&<Link href={href}>{action}</Link>}</div>;}
export function KPI({label,value,note,icon:Icon=FolderKanban}: {label:string;value:string|number;note:string;icon?:LucideIcon}) {
 return <Card className={styles.kpi}><div className={styles.kpi__heading}><span className={styles.kpi__label}>{label}</span><span className={styles.kpi__icon} aria-hidden="true"><Icon size={20} strokeWidth={1.65}/></span></div><strong className={styles.kpi__value}><bdi>{value}</bdi></strong><span className={styles.kpi__note}>{note}</span></Card>;
}
export const KPIIcons={projects:FolderKanban,pending:Clock,completed:CheckCheck,risk:TriangleAlert};
export function ProjectRow({project}: {project:Project}) {
 const {state}=useStudio();const progress=milestoneProgress(state,project.id);const label=project.status==='at-risk'?'At risk':project.status==='completed'?'Completed':project.health==='in-review'?'In review':'On track';
 return <Link className={`${styles.card} ${styles.project}`} href={`/projects/${project.slug}`}><div className={styles.project__head}><span className={styles.project__name}>{project.name}</span><Badge tone={project.status==='at-risk'?'danger':project.health==='in-review'?'warning':'success'}>{label}</Badge></div><div className={styles.project__meta}>{project.client} · {project.status==='at-risk'?'Delivery at risk':`${progress}% milestones complete`}</div><div className={styles.project__bar} role="progressbar" aria-label={`${project.name} milestone completion`} aria-valuenow={progress} aria-valuemin={0} aria-valuemax={100}><div className={styles.project__barFill} style={{width:`${progress}%`}}/></div></Link>;
}
export const reviewTone=(status:Review['status']):Tone=>status==='approved'?'success':status==='changes_requested'?'danger':'warning';
export const reviewLabel=(status:Review['status'],locale:'en'|'ar'='en'):string=>status==='approved'?(locale==='ar'?'معتمد':'Approved'):status==='changes_requested'?(locale==='ar'?'تعديلات مطلوبة':'Changes requested'):(locale==='ar'?'معلق':'Pending');
export function ReviewRow({review,selected,onSelect}:{review:Review;selected?:boolean;onSelect?:()=>void}) {
 const {state}=useStudio();const {locale}=useStudioTheme();const project=state.projects.find(p=>p.id===review.projectId);
 const content=<><span className={styles.review__thumb}><FileText size={20}/></span><span className={styles.review__copy}><span className={styles.review__title}>{review.title} / V{review.version}</span><br/><span className={styles.review__meta}>{project?.client} · {review.status==='pending'?`${locale==='ar'?'الموعد':'Due'} ${dateLabel(review.dueDate, locale)}`:review.status==='approved'?(locale==='ar'?'معتمد':'Approved'):(locale==='ar'?'تعديلات مطلوبة':'Changes requested')}</span></span><Badge tone={reviewTone(review.status)}>{reviewLabel(review.status,locale)}</Badge></>;
 return onSelect?<button type="button" aria-pressed={selected} onClick={onSelect} className={`${styles.review} ${selected?styles['review--selected']:''}`}>{content}</button>:<div className={styles.review}>{content}</div>;
}
export function TaskRow({task}: {task:Task}) {
 const {state,dispatch}=useStudio();const project=state.projects.find(p=>p.id===task.projectId);
 return <label className={`${styles.task} ${task.status==='done'?styles['task--done']:''}`}><input type="checkbox" className={styles.task__box} checked={task.status==='done'} disabled={task.status==='blocked'} title={task.status==='blocked'?'Resolve the dependency before completing this task':undefined} onChange={()=>dispatch({type:'task/toggle',id:task.id})} aria-label={`Mark ${task.title} complete`}/><span className={styles.task__copy}><span className={styles.task__title}>{task.title}</span><br/><span className={styles.task__meta}>{project?.name} · {task.assignee}</span></span><Badge tone={task.status==='blocked'?'danger':task.status==='done'?'success':'neutral'}>{task.status==='blocked'?'Blocked':task.status==='done'?'Done':'To do'}</Badge></label>;
}
export function DocumentPreview({title='Brand Guidelines',version=2,compact=false,brand='NORTHSTAR'}: {title?:string;version?:number;compact?:boolean;brand?:string}) {
 const {locale}=useStudioTheme();const isNorthstar=brand.toLowerCase().includes('northstar')&&title.toLowerCase().includes('guideline')&&version===2;
 if(isNorthstar)return <div dir="ltr" className={`${styles.document} ${styles['document--northstar']}`} aria-label={locale==='ar'?`غلاف دليل العلامة التجارية لنورثستار V${version}`:`Northstar Brand Guidelines version ${version} cover`}>
  <Image src="/northstar/brand-guidelines-v2.png" alt={locale==='ar'?'غلاف دليل العلامة التجارية لنورثستار V2 — نجمة البوصلة الكهرمانية والمناظر الجبلية':'Northstar Brand Guidelines V2 — amber compass star and mountain landscape'} fill sizes="(max-width: 767px) 350px, 650px" priority={compact}/>
 </div>;
 return <div className={styles.document} aria-label={`${brand}, version ${version} document cover`}><div className={styles.document__top}><span>{brand.toUpperCase()}</span><span>V{version} / 2026</span></div><strong className={styles.document__title}>{title}</strong><span className={styles.document__otherSymbol} aria-hidden="true"><FileText size={45}/></span><span className={styles.document__foot}>IDENTITY / DESIGN SYSTEM</span></div>;
}
export const FormStyles=styles;
