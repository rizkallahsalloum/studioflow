'use client';
import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {useEffect,useId,useMemo,useRef,useState,type KeyboardEvent,type PropsWithChildren} from 'react';
import {LayoutDashboard,FolderKanban,CheckCheck,ListTodo,CalendarDays,Files,UsersRound,ChartNoAxesCombined,Settings2,LifeBuoy,Search,Bell,MoreHorizontal,Languages,ArrowUpRight,Sun,Moon,ChevronDown,Check} from 'lucide-react';
import {useCopy,useStudio,useStudioTheme} from '@/domain/demo-store';
import type {LucideIcon} from 'lucide-react';
import s from './shell.module.scss';
const links:[string,string,string,LucideIcon][]=[
 ['Overview','نظرة عامة','/',LayoutDashboard],['Projects','المشاريع','/projects',FolderKanban],
 ['Approvals','الموافقات','/approvals',CheckCheck],['Tasks','المهام','/tasks',ListTodo],
 ['Calendar','التقويم','/calendar',CalendarDays],['Files','الملفات','/files',Files],
 ['Clients','العملاء','/clients',UsersRound],['Insights','التحليلات','/insights',ChartNoAxesCombined]
];
function StudioMark(){return <svg aria-hidden="true" viewBox="0 0 32 32" width="30" height="30"><path fill="currentColor" d="M16 1.5 20.8 11.2 30.5 16l-9.7 4.8L16 30.5l-4.8-9.7L1.5 16l9.7-4.8L16 1.5Zm0 8.2L13.7 16 16 22.3l2.3-6.3L16 9.7Z"/></svg>;}
export function Brand({compact=false}:{compact?:boolean}){return <Link className={`${s.shell__brand} ${compact?s['shell__brand--compact']:''}`} href="/" aria-label="StudioFlow, overview"><span className={s.shell__logo}><StudioMark/></span>{!compact&&<span>StudioFlow</span>}</Link>}
// Account-only actions are kept separate from destinations for daily studio work.
// The client portal is a distinct product experience, not a personal preference.
function AccountMenu({compact=false}:{compact?:boolean}){
 const t=useCopy();
 const {theme,setTheme}=useStudioTheme();
 const [open,setOpen]=useState(false);
 const popoverId=useId();
 const containerRef=useRef<HTMLDivElement>(null);
 const triggerRef=useRef<HTMLButtonElement>(null);
 const close=()=>{setOpen(false);triggerRef.current?.focus();};
 useEffect(()=>{
  if(!open)return;
  const outside=(event:PointerEvent)=>{
   if(!containerRef.current?.contains(event.target as Node))setOpen(false);
  };
  const escape=(event:globalThis.KeyboardEvent)=>{
   if(event.key==='Escape'){event.preventDefault();setOpen(false);triggerRef.current?.focus();}
  };
  document.addEventListener('pointerdown',outside);
  document.addEventListener('keydown',escape);
  containerRef.current?.querySelector<HTMLElement>('[role="menuitem"]')?.focus();
  return ()=>{document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape);};
 },[open]);
 const onMenuKeyDown=(event:KeyboardEvent<HTMLDivElement>)=>{
  if(!['ArrowDown','ArrowUp','Home','End'].includes(event.key))return;
  const items=Array.from(containerRef.current?.querySelectorAll<HTMLElement>('[role="menuitem"],[role="menuitemcheckbox"]')??[]);
  if(!items.length)return;
  event.preventDefault();
  const current=items.indexOf(document.activeElement as HTMLElement);
  const next=event.key==='Home'?0:event.key==='End'?items.length-1:event.key==='ArrowDown'?(current+1)%items.length:(current-1+items.length)%items.length;
  items[next]?.focus();
 };
 const themeIsDark=theme==='dark';
 return <div className={`${s.shell__account} ${compact?s['shell__account--compact']:''}`} ref={containerRef}>
  <button ref={triggerRef} type="button" className={s.shell__accountTrigger} aria-label={t('Alex Sullivan, account menu','أليكس سوليفان، قائمة الحساب')} aria-haspopup="menu" aria-expanded={open} aria-controls={open?popoverId:undefined} onClick={()=>setOpen(v=>!v)}>
   <span className={s.shell__avatar} aria-hidden="true">AS</span><ChevronDown size={15} strokeWidth={1.8} className={s.shell__accountChevron} aria-hidden="true"/>
  </button>
  {open&&<div id={popoverId} role="menu" aria-label={t('Account and preferences','الحساب والتفضيلات')} className={s.shell__accountMenu} onKeyDown={onMenuKeyDown}>
   <div className={s.shell__accountIdentity} role="presentation"><strong>{t('Alex Sullivan','أليكس سوليفان')}</strong><span>{t('Studio workspace','مساحة عمل الاستوديو')}</span></div>
   <Link href="/settings" role="menuitem" className={s.shell__accountItem} onClick={close}><Settings2 size={18} aria-hidden="true"/><span>{t('Settings','الإعدادات')}</span></Link>
   <Link href="/help" role="menuitem" className={s.shell__accountItem} onClick={close}><LifeBuoy size={18} aria-hidden="true"/><span>{t('Help & support','المساعدة والدعم')}</span></Link>
   <div role="separator" className={s.shell__accountDivider}/>
   <button type="button" role="menuitemcheckbox" aria-checked={themeIsDark} className={s.shell__accountItem} onClick={()=>{setTheme(theme==='light'?'dark':'light');close();}}>
    {themeIsDark?<Moon size={18} aria-hidden="true"/>:<Sun size={18} aria-hidden="true"/>}
    <span>{t('Dark appearance','المظهر الداكن')}</span>
    <span className={s.shell__accountValue}>{themeIsDark?t('On','مفعّل'):t('Off','متوقف')}</span>
    {themeIsDark&&<Check size={16} aria-hidden="true"/>}
   </button>
  </div>}
 </div>;
}
export function AppShell({children}:PropsWithChildren){
 const pathname=usePathname();const t=useCopy();const {state}=useStudio();const {locale,setLocale}=useStudioTheme();
 const [search,setSearch]=useState('');const [searchOpen,setSearchOpen]=useState(false);const [moreOpen,setMoreOpen]=useState(false);
 const active=(url:string)=>url==='/'?pathname==='/':pathname===url||pathname.startsWith(url+'/');
 const matches=useMemo(()=>{
  const q=search.toLocaleLowerCase().trim();if(!q)return [];
  const results=[...state.projects.map(p=>({label:p.name,meta:p.client,href:`/projects/${p.slug}`})),...state.reviews.map(r=>({label:`${r.title} V${r.version}`,meta:r.reviewer,href:`/portal/review/${r.id}`}))];
  return results.filter(x=>`${x.label} ${x.meta}`.toLowerCase().includes(q)).slice(0,6);
 },[search,state.projects,state.reviews]);
 const mobile=[links[0],links[1],links[3]];
 return <div className={s.shell}>
  <a className={s.shell__skip} href="#main-content">{t('Skip to content','تجاوز إلى المحتوى')}</a>
  <aside className={s.shell__sidebar} aria-label={t('Workspace navigation','التنقل في مساحة العمل')}>
   <div className={s.shell__railBrand}><Brand compact/></div>
   <nav className={s.shell__nav} aria-label={t('Main navigation','التنقل الرئيسي')}>
    {links.map(([en,ar,href,Icon],index)=><Link key={`${en}-${index}`} href={href} title={t(en,ar)} data-label={t(en,ar)} aria-label={t(en,ar)} className={`${s.shell__navLink} ${active(href)?s['shell__navLink--active']:''}`} aria-current={active(href)?'page':undefined}><span className={s.shell__navIcon}><Icon aria-hidden="true" size={20} strokeWidth={1.7}/></span></Link>)}
   </nav>
  </aside>
  <div className={s.shell__content}>
   <header className={s.shell__topbar}>
    <div className={s.shell__searchArea}>
     <Search size={18} aria-hidden="true"/>
     <label htmlFor="studioflow-global-search" className="sr-only">{t('Search projects, files and clients','ابحث في المشاريع والملفات والعملاء')}</label>
     <input id="studioflow-global-search" type="search" value={search} onChange={e=>{setSearch(e.target.value);setSearchOpen(true)}} onFocus={()=>setSearchOpen(true)} onBlur={()=>setTimeout(()=>setSearchOpen(false),150)} placeholder={t('Search projects, files, clients…','البحث في المشاريع والملفات والعملاء…')}/>
     {searchOpen&&search.trim()&&<div className={s.shell__searchResults} role="listbox" aria-label={t('Search results','نتائج البحث')}>
      {matches.length?matches.map(m=><Link key={m.href} href={m.href} onClick={()=>{setSearch('');setSearchOpen(false)}} className={s.shell__searchResult}><strong>{m.label}</strong><span>{m.meta}</span></Link>):<p>{t('No matching projects or files','لا توجد مشاريع أو ملفات مطابقة')}</p>}
     </div>}
    </div>
    <div className={s.shell__topActions}><Link href="/portal" className={s.shell__portalLink} aria-current={active('/portal')?'page':undefined} title={t('Preview the client-facing experience','معاينة واجهة العميل')}><span>{t('Client portal','بوابة العميل')}</span><ArrowUpRight size={16} aria-hidden="true"/></Link><Link className={s.shell__iconButton} href="/approvals" aria-label={t('Pending reviews','المراجعات المعلقة')}><Bell size={19}/>{state.reviews.some(r=>r.status==='pending')&&<span className={s.shell__notificationDot}/>}</Link><button type="button" className={s.shell__language} onClick={()=>setLocale(locale==='en'?'ar':'en')} aria-label={t('Switch to Arabic','التبديل إلى الإنجليزية')} title={t('Switch to Arabic','التبديل إلى الإنجليزية')}><Languages size={16} aria-hidden="true"/><span>{locale==='en'?'عربي':'EN'}</span></button><AccountMenu/></div>
   </header>
   <div className={s.shell__mobileHeader}><Brand/><div className={s.shell__mobileActions}><button className={s.shell__iconButton} onClick={()=>setLocale(locale==='en'?'ar':'en')} type="button" aria-label={t('Switch to Arabic','التبديل إلى الإنجليزية')} title={t('Switch to Arabic','التبديل إلى الإنجليزية')}>{locale==='en'?'عربي':'EN'}</button><Link href="/approvals" aria-label={t('Reviews','المراجعات')} className={s.shell__iconButton}><Bell size={20}/></Link><AccountMenu compact/></div></div>
   <main id="main-content" className={s.shell__main}>{children}</main>
  </div>
  <nav className={s.shell__mobileNav} aria-label={t('Mobile navigation','التنقل على الهاتف')}>
   {mobile.map(([en,ar,href,Icon])=><Link key={href} href={href} className={`${s.shell__mobileItem} ${active(href)?s['shell__mobileItem--active']:''}`} aria-current={active(href)?'page':undefined}><span><Icon size={20} strokeWidth={1.8}/></span><small>{t(en,ar)}</small></Link>)}
   <button type="button" className={`${s.shell__mobileItem} ${moreOpen?s['shell__mobileItem--active']:''}`} aria-expanded={moreOpen} aria-controls="mobile-more" onClick={()=>setMoreOpen(!moreOpen)}><span><MoreHorizontal size={20}/></span><small>{t('More','المزيد')}</small></button>
   {moreOpen&&<div className={s.shell__moreMenu} id="mobile-more">{links.slice(2).filter(x=>x[0]!=='Tasks').map(([en,ar,href,Icon])=><Link href={href} key={href} onClick={()=>setMoreOpen(false)}><Icon size={18}/>{t(en,ar)}</Link>)}<Link href="/portal" onClick={()=>setMoreOpen(false)}><ArrowUpRight size={18} aria-hidden="true"/>{t('Client portal','بوابة العميل')}</Link></div>}
  </nav>
 </div>;
}
