import { NextResponse } from 'next/server';
import { isMock } from '../../_helpers';
export const dynamic='force-dynamic';
export async function GET(){
  if(isMock()) return NextResponse.json([{ id:'S-1001', station_id:'DEMO-2', status:'charging', kwh:4.2, started_at:new Date(Date.now()-3600*1000).toISOString() }]);
  return NextResponse.json({ error:'mock off, configure APIs' }, { status:500 });
}
