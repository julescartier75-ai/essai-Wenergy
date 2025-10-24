import { NextResponse } from 'next/server';
import { isMock } from '../../_helpers';
export const dynamic='force-dynamic';
export async function GET(){
  if(isMock()){
    const now=Date.now();
    const points=[...Array(48)].map((_,i)=>{ const ts=new Date(now-(48-i)*30*60*1000).toISOString(); const pv=Math.max(0, Math.sin(i/48*Math.PI)*4200+(Math.random()*200-100)); const house=1200+Math.random()*900; return { ts, production_w:Math.round(pv), consumption_w:Math.round(house) }; });
    return NextResponse.json(points);
  }
  return NextResponse.json({ error:'mock off, configure APIs' }, { status:500 });
}
