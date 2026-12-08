import {useEffect,useState,useCallback,useRef} from 'react';

const sessoesUrl='/api/v1/reciclaverso/sessoes';
const localUrl='/api/telemetria/reciclaverso/v1';
function swaggerDocument(spec) {
  const data=JSON.stringify(spec).replaceAll('<','\\u003c');
  return `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Swagger do Reciclaverso</title><link rel="stylesheet" href="/vendor/swagger-ui/swagger-ui.css"><div id="swagger"></div><script src="/vendor/swagger-ui/swagger-ui-bundle.js"></script><script>SwaggerUIBundle({dom_id:"#swagger",spec:${data},validatorUrl:null,supportedSubmitMethods:[],defaultModelsExpandDepth:-1})</script></html>`;
}


import {Geral,Desempenho,Classificacao,Partidas} from './analytics/Panels';
import Exportar from './analytics/Exportar';
import {catalogo} from '../server/reciclaverso/gerador.mjs';
const tabs=['Visão geral','Desempenho','Classificação','Partidas','Exportação','Swagger da API','Demonstração'];
const rotulos={origem:'Proveniência',plataforma:'Plataforma',build:'Build',config:'Configuração (SHA-256)',estado:'Estado',qualidade:'Qualidade',categoria:'Categoria',modelo:'Modelo'};

export default function ScoreDashboard({cloud}){
 const [tab,setTab]=useState(tabs[0]),[filters,setFilters]=useState({}),[rev,refresh]=useState(0);
 const [a,setA]=useState(null),[error,fail]=useState(false),[extra,setExtra]=useState(null),[detail,setDetail]=useState(null);
 const ticket=useRef(0);
 const query=useCallback(async(view,params={},signal)=>{
   const demo=view==='demo',qs=new URLSearchParams(demo?{}:{...params,view});
   const url=demo?(cloud?.telemetryUrl||localUrl):(cloud?.analyticsUrl||sessoesUrl);
   const r=await fetch(url+(qs.size?'?'+qs:''),{headers:cloud?.telemetryHeaders(),cache:'no-store',signal});
   if(!r.ok)throw Error('HTTP '+r.status);return r.json();
 },[cloud]);
 const aux=tab===tabs[5]?'openapi':tab===tabs[6]?'demo':null;
 useEffect(()=>{
   const c=new AbortController();fail(false);setDetail(null);ticket.current++;
   if(aux)setExtra(null);else setA(null);
   query(aux||'analytics',aux?{}:filters,c.signal).then(data=>{if(!c.signal.aborted)(aux?setExtra:setA)(data)}).catch(()=>{if(!c.signal.aborted)fail(true)});
   return ()=>c.abort();
 },[query,filters,rev,aux]);
 async function abrir(row){
   const id=++ticket.current;setDetail({loading:true});
   try{const data=await query('detalhe',{...filters,digest:row.sha256});if(id===ticket.current)setDetail({row,data})}
   catch{if(id===ticket.current)setDetail({error:true})}
 }
 const opcoes={...a?.opcoes,categoria:Object.keys(catalogo),modelo:filters.categoria?catalogo[filters.categoria]:Object.values(catalogo).flat()};
 function change(k,value){setFilters(prev=>{const f={...prev};if(k==='categoria')delete f.modelo;if(value)f[k]=value;else delete f[k];return f})}
 return <main className="admin-main telemetry an"><div className="an-row"><div><h1>Reciclaverso</h1><p className="an-sub">Análise de partidas</p></div><button onClick={()=>refresh(n=>n+1)}>Atualizar</button></div>
 <nav className="an-nav" aria-label="Análises do Reciclaverso">{tabs.map(t=><button key={t} aria-pressed={tab===t} onClick={()=>setTab(t)}>{t}</button>)}</nav>
 {!aux&&<details className="an-filters"><summary>Filtrar partidas{Object.keys(filters).length?' · '+Object.keys(filters).length:''}</summary><div>
 {['de','ate'].map(k=><label key={k}>{k==='de'?'De (UTC)':'Até (UTC)'}<input type="date" value={filters[k]||''} onChange={e=>change(k,e.target.value)}/></label>)}
 {Object.entries(rotulos).map(([k,v])=><label key={k}>{v}<select value={filters[k]||''} onChange={e=>change(k,e.target.value)}><option value="">Todas</option>{(opcoes[k]||[]).map(val=><option key={val} value={val}>{val}</option>)}</select></label>)}<button onClick={()=>setFilters({})}>Limpar filtros</button></div></details>}
 {error?<p role="alert">Falha ao consultar os registros. Confira a sessão e tente atualizar.</p>:aux?
 !extra?<p role="status">Carregando…</p>:aux==='openapi'?<iframe title="Swagger do Reciclaverso" sandbox="allow-scripts" srcDoc={swaggerDocument(extra)}/>:<section className="an-panel"><h3>Demonstração sintética</h3><p>{extra.partidas} partidas · Recorde: {extra.maior_pontuacao??'—'}</p>{extra.sessoes.map(s=><p key={s.partida_id}>{s.partida_id} · {s.pontos} pontos</p>)}</section>:
 !a?<p role="status">Carregando partidas…</p>:<><div className="an-scope"><strong>{a.principal.length} partida(s) na coorte</strong><span>{a.coorte?a.coorte.origem+' · configuração '+a.coorte.config.slice(0,12):'Sem partidas elegíveis'}</span></div>
 <p className="an-muted">Agregados da configuração e proveniência elegíveis mais recentes no recorte. Contagens de registros e histórico incluem diagnósticos.</p>
 {!a.historico.length&&<p role="status">Nenhuma partida encontrada neste recorte.</p>}
 {tab===tabs[0]?<Geral a={a}/>:tab===tabs[1]?<Desempenho a={a}/>:tab===tabs[2]?<Classificacao a={a}/>:tab===tabs[3]?<Partidas a={a} abrir={abrir} detail={detail}/>:<Exportar a={a} f={filters} query={query} cloud={cloud} refresh={()=>refresh(n=>n+1)}/>}</>}
 </main>;
}
