/** SVG upper-half arc. Our angular coordinates run from 180° (left) to 0° (right).
 * SVG's clockwise sweep flag 1 draws the upper semicircle, not the lower smile. */
export function gaugeArc(fromAngle:number,toAngle:number,radius=92,cx=130,cy=126):string {
  const rad=(degrees:number)=>degrees*Math.PI/180;
  const point=(angle:number)=>[cx+radius*Math.cos(rad(angle)),cy-radius*Math.sin(rad(angle))];
  const [x1,y1]=point(fromAngle),[x2,y2]=point(toAngle);
  return `M ${x1.toFixed(3)} ${y1.toFixed(3)} A ${radius} ${radius} 0 0 1 ${x2.toFixed(3)} ${y2.toFixed(3)}`;
}

export function projectGaugeSegments(counts:{onTrack:number;inReview:number;atRisk:number;onHold?:number}) {
  const defs=[
    {key:'onTrack',value:counts.onTrack,color:'#35744c'},
    {key:'inReview',value:counts.inReview,color:'#ffb400'},
    {key:'atRisk',value:counts.atRisk,color:'#a13f36'},
    {key:'onHold',value:counts.onHold??0,color:'#bfc0bb'}
  ] as const;
  const total=defs.reduce((sum,segment)=>sum+segment.value,0);
  let angle=180;
  const segments=defs.map(segment=>{
    const span=total?segment.value/total*180:0;
    const start=angle;
    angle-=span;
    // Small fixed visual gap, while remaining proportional to the underlying counts.
    const inset=Math.min(1.2,span/8);
    return {...segment,from:start-inset,to:angle+inset};
  });
  return {segments,total};
}
