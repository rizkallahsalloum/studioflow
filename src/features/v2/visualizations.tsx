'use client';
import {useCopy,useStudioTheme} from '@/domain/demo-store';
import styles from './v2.module.scss';
import {gaugeArc,projectGaugeSegments} from '@/domain/gauge-geometry';

const samples=[46,62,56,75,75,84];
function curve(values:number[]) {
 const xy=values.map((v,i)=>({x:18+i*66,y:160-v*1.45}));
 return xy.reduce((d,p,i)=>{
  if(i===0)return `M ${p.x} ${p.y}`;
  const prev=xy[i-1];const dx=(p.x-prev.x)*0.4;
  return `${d} C ${prev.x+dx} ${prev.y}, ${p.x-dx} ${p.y}, ${p.x} ${p.y}`;
 },'');
}
export function DeliveryTrend({compact=false}:{compact?:boolean}) {
 const t=useCopy();const {locale}=useStudioTheme();
 return <div className={styles.trend}>
  <div className={styles.trend__summary}><div><span className={styles.eyebrow}>{t('ON-TIME DELIVERY','التسليم في الموعد')}</span><strong className={styles.trend__value}><bdi>84%</bdi></strong><span className={styles.trend__change}>↗ {t('9 pts vs W1','9 نقاط عن الأسبوع الأول')}</span></div><span className={styles.trend__key}><i/>{t('On time','في الموعد')}</span></div>
  <div className={styles.trend__plot}>
   <svg viewBox="0 0 380 180" preserveAspectRatio="none" style={locale==='ar'?{transform:'scaleX(-1)'}:undefined} role="img" aria-label={t('Illustrative weekly on-time delivery: 46, 62, 56, 75, 75, 84 percent','بيانات توضيحية للتسليم الأسبوعي: 46 و62 و56 و75 و75 و84 بالمئة')}>
    <defs><linearGradient id="trendArea" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--sf-surface-subtle)"/><stop offset="1" stopColor="var(--sf-surface-card)"/></linearGradient></defs>
    <path d={`${curve(samples)} L 348 175 L 18 175 Z`} fill="url(#trendArea)"/>
    <path d={curve(samples)} stroke="var(--sf-chart-primary)" strokeWidth="2.2" fill="none" strokeLinecap="round" strokeLinejoin="round"/>
   </svg>
   {/* HTML markers are measured in CSS pixels, so they remain true circles even as
       the decorative SVG line/area stretches to fill a wide responsive card. */}
   {samples.map((value,index)=>{
    const x=(18+index*66)/380*100;
    const y=(160-value*1.45)/180*100;
    return <span key={index} aria-hidden="true" data-trend-dot className={styles.trend__dot} style={{left:`${locale==='ar'?100-x:x}%`,top:`${y}%`}}/>;
   })}
   <span className={styles.trend__callout}><bdi>84%</bdi></span>
  </div>
  <div className={styles.trend__labels} dir={locale==='ar'?'rtl':'ltr'}>{['W1','W2','W3','W4','W5','W6'].map(x=><span key={x}>{x}</span>)}</div>
  {!compact&&<p className={styles.caption}>{t('Illustrative six-week case-study data; not live performance.','بيانات توضيحية لستة أسابيع، وليست مؤشرات مباشرة.')}</p>}
 </div>;
}
export function ProjectGauge({onTrack,inReview,atRisk,onHold=0}:{onTrack:number;inReview:number;atRisk:number;onHold?:number}){
 const t=useCopy();
 const {segments,total}=projectGaugeSegments({onTrack,inReview,atRisk,onHold});
 const labels={onTrack:t('On track','وفق الخطة'),inReview:t('In review','قيد المراجعة'),atRisk:t('At risk','معرّض للخطر'),onHold:t('On hold','متوقف')};
 return <div className={styles.gauge}>
  <svg viewBox="0 0 260 164" preserveAspectRatio="xMidYMid meet" aria-label={t(`${total} tracked projects by status`,`${total} مشاريع بحسب الحالة`)} role="img">
   <path d={gaugeArc(180,0)} fill="none" stroke="var(--sf-surface-subtle)" strokeWidth="17" strokeLinecap="round"/>
   {segments.filter(s=>s.value>0).map(s=><path key={s.key} d={gaugeArc(s.from,s.to)} fill="none" stroke={s.color} strokeWidth="17" strokeLinecap="butt"/>)}
   <text x="130" y="123" textAnchor="middle" fontSize="36" fontWeight="700" fill="var(--sf-text-primary)">{total}</text>
   <text x="130" y="149" textAnchor="middle" fontSize="12" fill="var(--sf-text-secondary)">{t('Projects tracked','المشاريع المتابعة')}</text>
  </svg>
  <div className={styles.gauge__legend}>{segments.map(s=><span key={s.key}><i style={{backgroundColor:s.color}}/>{labels[s.key]} <bdi>({s.value})</bdi></span>)}</div>
 </div>;
}
