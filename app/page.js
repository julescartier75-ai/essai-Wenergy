'use client';
import { useEffect, useMemo, useState } from 'react';
import { Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip as RTooltip, XAxis, YAxis } from 'recharts';

export default function Page(){
  const [loading,setLoading]=useState(true); const [error,setError]=useState(null);
  const [now,setNow]=useState(null); const [history,setHistory]=useState([]);
  const [stations,setStations]=useState([]); const [sessions,setSessions]=useState([]);
  const [selectedStation,setSelectedStation]=useState(''); const [newCurrent,setNewCurrent]=useState('');
  async function fetchAll(){
    const getJson=async(u)=>{ const r=await fetch(u,{cache:'no-store'}); const t=await r.text(); if(!r.ok){try{const j=JSON.parse(t); throw new Error(`${u}: ${j.error||r.statusText}`);}catch{throw new Error(`${u}: HTTP ${r.status} – ${t.slice(0,120)}...`);} } try{return JSON.parse(t);}catch{throw new Error(`${u}: réponse non-JSON`);} };
    try{ setLoading(true);
      const [a,b,c,d]=await Promise.all([
        getJson('/api/solar/now'), getJson('/api/solar/history?hours=24'), getJson('/api/ecarup/stations'), getJson('/api/ecarup/sessions')
      ]); setNow(a); setHistory(b); setStations(c); setSessions(d); if(!selectedStation && c?.length) setSelectedStation(String(c[0].id)); setError(null);
    } catch(e){ setError(String(e.message||e)); } finally { setLoading(false); }
  }
  useEffect(()=>{ fetchAll(); const id=setInterval(fetchAll,30000); return ()=>clearInterval(id); },[]);
  const totals=useMemo(()=>{ const p=Number(now?.production_w||0); const c=Number(now?.consumption_w||0); const gi=Number(now?.grid_import_w||0); const ge=Number(now?.grid_export_w||0); const b=Number(now?.battery_w||0); const s=Number(now?.battery_soc||0); return {p,c,gi,ge,b,s}; },[now]);
  const fmt=(w)=> w>=1000?`${(w/1000).toFixed(2)} kW`:`${Math.round(w)} W`;
  return (<main className='min-h-screen p-6'>
    <div className='max-w-6xl mx-auto space-y-6'>
      <header className='flex items-center justify-between'>
        <div><h1 className='text-3xl font-semibold tracking-tight'>Tableau énergie</h1><p className='text-slate-600'>Mode démo prêt à l'emploi</p></div>
        <div className='flex items-center gap-2'><button className='btn btn-secondary' onClick={fetchAll}>Actualiser</button></div>
      </header>
      {error && <div className='card text-red-700 bg-red-50'>Erreur : {error}</div>}
      <div className='grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4'>
        <div className='card'><div className='label'>Production solaire</div><div className='kpi mt-2'>{fmt(totals.p)}</div></div>
        <div className='card'><div className='label'>Consommation</div><div className='kpi mt-2'>{fmt(totals.c)}</div><div className='text-xs text-slate-500'>{totals.gi>0?`Dont réseau : ${fmt(totals.gi)}`:`Injection réseau : ${fmt(totals.ge)}`}</div></div>
        <div className='card'><div className='label'>Batterie</div><div className='kpi mt-2'>{fmt(Math.abs(totals.b))} {totals.b>=0?'(charge)':'(décharge)'}</div><div className='text-xs text-slate-500'>SoC : {Number.isFinite(totals.s)?`${totals.s}%`:'–'}</div></div>
        <div className='card'><div className='label'>Réseau</div><div className='kpi mt-2'>{totals.gi>0?`Import ${fmt(totals.gi)}`:`Export ${fmt(totals.ge)}`}</div></div>
      </div>
      <div className='card'>
        <h2 className='text-lg font-medium mb-3'>Dernières 24h</h2>
        <div className='h-64'>
          <ResponsiveContainer width='100%' height='100%'>
            <AreaChart data={history.map(d=>({ts:new Date(d.ts).toLocaleTimeString([], {hour:'2-digit',minute:'2-digit'}), production:d.production_w/1000, consumption:d.consumption_w/1000 }))} margin={{top:10,right:20,bottom:0,left:-20}}>
              <defs>
                <linearGradient id='g1' x1='0' y1='0' x2='0' y2='1'><stop offset='5%' stopColor='currentColor' stopOpacity={0.25}/><stop offset='95%' stopColor='currentColor' stopOpacity={0}/></linearGradient>
                <linearGradient id='g2' x1='0' y1='0' x2='0' y2='1'><stop offset='5%' stopColor='currentColor' stopOpacity={0.25}/><stop offset='95%' stopColor='currentColor' stopOpacity={0}/></linearGradient>
              </defs>
              <CartesianGrid strokeDasharray='3 3' />
              <XAxis dataKey='ts' /><YAxis unit=' kW' />
              <RTooltip formatter={(v)=>`${Number(v).toFixed(2)} kW`} />
              <Area type='monotone' dataKey='production' stroke='currentColor' fillOpacity={1} fill='url(#g1)' name='Production' />
              <Area type='monotone' dataKey='consumption' stroke='currentColor' fillOpacity={1} fill='url(#g2)' name='Consommation' />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  </main>);
}
