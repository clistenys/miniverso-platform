import {createClientFromRequest} from 'npm:@base44/sdk@0.8.64';
import {secrets} from 'base44:runtime';
import {syntheticRun,scoreRule} from './profile.ts';

import {telemetrySpec} from './openapi.js';

const json=(value,status=200)=>Response.json(value,{status,headers:{'Cache-Control':'no-store'}});
async function digest(input) {
  const bytes=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(input));
  return Array.from(new Uint8Array(bytes),v=>v.toString(16).padStart(2,'0')).join('');
}
async function readPayload(request) {
  const reader=request.body?.getReader();
  if(!reader) return '';
  const parts=[];let size=0;
  for(;;) {
    const {value,done}=await reader.read();
    if(done) break;
    size+=value.length;
    if(size>32768) {await reader.cancel();return null;}
    parts.push(value);
  }
  return new Blob(parts).text();
}
export default async function(request:Request) {
  const client=createClientFromRequest(request);
  if(request.method==='GET') {
    if (!request.headers.get('authorization')) return json({estado:'NAO_AUTORIZADO'},401);
    let user;
    try { user=await client.auth.me(); } catch { return json({estado:'NAO_AUTORIZADO'},401); }
    if (user?.role !== 'admin') return json({estado:'ACESSO_NEGADO'},403);
    const url=new URL(request.url);
    if (url.searchParams.get('view')==='openapi') return json(telemetrySpec('/api/apps/6b178264ef00889de7902ceb/functions/syntheticTelemetry',true));
    const receipts=client.asServiceRole.entities.DemoReceipt;
    const runs=new Map();
    for(let skip=0;;skip+=100) {
      const rows=await receipts.list('id',100,skip,['run_id','points','digest']);
      for(const row of rows) {
        const prev=runs.get(row.run_id);
        if(!prev) runs.set(row.run_id,{digest:row.digest,points:row.points});
        else if(prev.digest!==row.digest) prev.conflict=true;
      }
      if(rows.length<100) break;
    }
    let partidas=0, maior_pontuacao=null;
    for(const r of runs.values()) if(!r.conflict) {partidas++;maior_pontuacao=maior_pontuacao===null?r.points:Math.max(r.points,maior_pontuacao);}
    const sessoes=Array.from(runs).filter(([,r])=>!r.conflict).map(([partida_id,r])=>({partida_id,pontos:r.points}));
    return json({partidas,maior_pontuacao,sessoes,origem:'SINTETICA',regra:scoreRule});
  }
  if(request.method!=='POST') return json({estado:'METODO_INVALIDO'},405);
  const key=secrets.get('MINIVERSO_TELEMETRY_TOKEN');
  if(!key || (await digest(request.headers.get('x-telemetry-token')||'')) !== (await digest(key))) return json({estado:'NAO_AUTORIZADO'},401);
  if(request.headers.get('content-type')?.split(';')[0]!=='application/json') return json({estado:'FORMATO_INVALIDO'},415);
  const raw=await readPayload(request);
  if(raw===null) return json({estado:'LOTE_MUITO_GRANDE'},413);
  let run;
  try {run=JSON.parse(raw);} catch {return json({estado:'JSON_INVALIDO'},400);}
  if(typeof run?.partida_id!=='string'||!/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(run.partida_id)||
     !Number.isInteger(run.semente)||run.semente<0||run.semente>255||
     JSON.stringify(run)!==JSON.stringify(syntheticRun(run.partida_id,run.semente))||
     raw.replace(/[\x20\t\r\n]/g,'')!==JSON.stringify(syntheticRun(run.partida_id,run.semente)))
    return json({estado:'FORA_DO_PERFIL_SINTETICO'},422);
  const sha256=await digest(raw), filter={run_id:run.partida_id};
  const receipts=client.asServiceRole.entities.DemoReceipt;
  const same=await receipts.filter({...filter,digest:sha256},'id',1);
  if(!same.length) await receipts.create({...filter,digest:sha256,original:raw,points:run.resultado_comercial.pontos});
  const others=await receipts.filter({...filter,digest:{$ne:sha256}},'id',1);
  const status=others.length?409:same.length?200:201;
  return json({partida_id:run.partida_id,sha256,estado:status===409?'CONFLITO':same.length?'CONFIRMADA':'REGISTRADA'},status);
}

