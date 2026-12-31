import {ProjectDetailScreen} from '@/features/v2/MainScreens';
export default async function Page({params}:{params:Promise<{slug:string}>}) {const {slug}=await params;return <ProjectDetailScreen slug={slug}/>;}
