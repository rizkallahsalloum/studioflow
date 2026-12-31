import {ClientReviewV2} from '@/features/v2/ClientJourney';
export default async function Page({params}:{params:Promise<{id:string}>}) {const {id}=await params;return <ClientReviewV2 id={id}/>;}
