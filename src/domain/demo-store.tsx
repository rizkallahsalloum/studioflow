'use client';
import {createContext,useContext,useEffect,useMemo,useState,type PropsWithChildren} from 'react';
import {cloneSeed,reduceStudio} from './logic';
import type {StudioAction,StudioState} from './types';
const KEY='studioflow:demo:v1';
export type Locale='en'|'ar';
type StudioContextValue={state:StudioState;dispatch:(action:StudioAction)=>void;reset:()=>void;hydrated:boolean};
type PreferenceValue={theme:'light'|'dark';setTheme:(theme:'light'|'dark')=>void;locale:Locale;setLocale:(locale:Locale)=>void};
const StudioContext=createContext<StudioContextValue|null>(null);
const PreferencesContext=createContext<PreferenceValue|null>(null);
function validState(value:unknown):value is StudioState{
 if(!value||typeof value!=='object')return false;
 const v=value as Partial<StudioState>;
 return Array.isArray(v.projects)&&Array.isArray(v.reviews)&&Array.isArray(v.tasks)&&Array.isArray(v.milestones)&&Array.isArray(v.activities);
}
export function StudioProvider({children}:PropsWithChildren){
 const[state,setState]=useState<StudioState>(cloneSeed);
 const[hydrated,setHydrated]=useState(false);
 const[theme,setTheme]=useState<'light'|'dark'>('light');
 const[locale,setLocale]=useState<Locale>('en');
 useEffect(()=>{
  try{const raw=localStorage.getItem(KEY);if(raw){const value:unknown=JSON.parse(raw);if(validState(value))setState(value);}}catch{/* Seed remains usable */}
  try{if(localStorage.getItem('studioflow:theme')==='dark')setTheme('dark');if(localStorage.getItem('studioflow:locale')==='ar')setLocale('ar');}catch{/* Storage optional */}
  setHydrated(true);
 },[]);
 useEffect(()=>{if(!hydrated)return;try{localStorage.setItem(KEY,JSON.stringify(state));}catch{/* Storage optional */}},[state,hydrated]);
 useEffect(()=>{document.documentElement.dataset.theme=theme;if(hydrated)try{localStorage.setItem('studioflow:theme',theme);}catch{}},[theme,hydrated]);
 useEffect(()=>{document.documentElement.lang=locale;document.documentElement.dir=locale==='ar'?'rtl':'ltr';if(hydrated)try{localStorage.setItem('studioflow:locale',locale);}catch{}},[locale,hydrated]);
 const value=useMemo<StudioContextValue>(()=>({state,hydrated,dispatch(action){setState(s=>reduceStudio(s,action));},reset(){setState(cloneSeed());}}),[state,hydrated]);
 const prefs=useMemo<PreferenceValue>(()=>({theme,setTheme,locale,setLocale}),[theme,locale]);
 return <StudioContext.Provider value={value}><PreferencesContext.Provider value={prefs}>{children}</PreferencesContext.Provider></StudioContext.Provider>;
}
export function useStudio(){const context=useContext(StudioContext);if(!context)throw new Error('StudioProvider required');return context;}
export function useStudioTheme(){const context=useContext(PreferencesContext);if(!context)throw new Error('StudioProvider required');return context;}
export function useLocale(){return useStudioTheme();}
export function useCopy(){const {locale}=useLocale();return (en:string,ar:string)=>locale==='ar'?ar:en;}
