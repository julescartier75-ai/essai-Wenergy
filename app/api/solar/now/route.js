import { NextResponse } from 'next/server';
import { isMock } from '../../_helpers';
export const dynamic='force-dynamic';
export async function GET(){
  if(isMock()) return NextResponse.json({ ts:new Date().toISOString(), production_w:3000, consumption_w:2500, grid_import_w:0, grid_export_w:300, battery_w:200, battery_soc:62 });
  return NextResponse.json({ error:'mock off, configure APIs' }, { status:500 });
}
