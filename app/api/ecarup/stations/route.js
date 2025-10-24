import { NextResponse } from 'next/server';
import { isMock } from '../../_helpers';
export const dynamic='force-dynamic';
export async function GET(){
  if(isMock()) return NextResponse.json([{ id:'DEMO-1', name:'Garage', status:'idle', max_current:16, location:'Maison' }, { id:'DEMO-2', name:'Allée', status:'charging', max_current:20, location:'Maison' }]);
  return NextResponse.json({ error:'mock off, configure APIs' }, { status:500 });
}
