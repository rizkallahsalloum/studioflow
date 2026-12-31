import {DecisionConfirmation} from '@/features/v2/ClientJourney';
export default async function Page({params}:{params:Promise<{id:string}>}) {const {id}=await params;return <DecisionConfirmation id={id}/>;}
