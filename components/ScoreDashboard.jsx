import {useEffect,useState} from 'react';

const localUrl='/api/telemetria/reciclaverso/v1';
function swaggerDocument(spec) {
  const data=JSON.stringify(spec).replaceAll('<','\\u003c');
  return `<!doctype html><html lang="pt-BR"><meta charset="utf-8"><title>Swagger do Reciclaverso</title><link rel="stylesheet" href="/vendor/swagger-ui/swagger-ui.css"><div id="swagger"></div><script src="/vendor/swagger-ui/swagger-ui-bundle.js"></script><script>SwaggerUIBundle({dom_id:"#swagger",spec:${data},validatorUrl:null,supportedSubmitMethods:[],defaultModelsExpandDepth:-1})</script></html>`;
}

export default function ScoreDashboard({cloud}) {
  const [tab,setTab]=useState('resultados');
  const [revision,setRevision]=useState(0);
  const [data,setData]=useState(null);
  const [error,setError]=useState(false);
  useEffect(()=>{
    const controller=new AbortController();
    setData(null);
    setError(false);
    async function load() {
      try {
        const url=(cloud?.telemetryUrl || localUrl)+(tab==='swagger'?'?view=openapi':'');
        const response=await fetch(url,{headers:cloud?.telemetryHeaders(),cache:'no-store',signal:controller.signal});
        if (!response.ok) throw Error();
        const result=await response.json();
        if (!controller.signal.aborted) setData({tab,result});
      } catch { if (!controller.signal.aborted) setError(true); }
    }
    load();
    return ()=>controller.abort();
  },[tab,revision,cloud]);
  const result=data?.tab===tab?data.result:null;
  return <main className="admin-main telemetry"><h1>Telemetria do Reciclaverso</h1>
    <p>Dados sintéticos · Acesso administrativo</p>
    <div className="admin-actions">
      <button aria-pressed={tab==='resultados'} onClick={()=>setTab('resultados')}>Resultados</button>
      <button aria-pressed={tab==='swagger'} onClick={()=>setTab('swagger')}>Swagger da API</button>
      <button onClick={()=>setRevision(n=>n+1)}>Atualizar</button>
    </div>
    {error?<p role="alert">Não foi possível consultar a API. Confira sua sessão e tente novamente.</p>:
      !result?<p role="status">Carregando…</p>:tab==='swagger'?
      <iframe title="Swagger do Reciclaverso" sandbox="allow-scripts" srcDoc={swaggerDocument(result)}/>:
      <section aria-label="Pontuações do Reciclaverso"><dl>
        <div><dt>Partidas elegíveis</dt><dd>{result.partidas}</dd></div>
        <div><dt>Maior pontuação</dt><dd>{result.maior_pontuacao===null?'Sem recorde':result.maior_pontuacao+' pts'}</dd></div>
      </dl><h2>Sessões elegíveis</h2>
      {result.sessoes.length?<table><thead><tr><th>Sessão</th><th>Pontos</th></tr></thead>
        <tbody>{result.sessoes.map(s=><tr key={s.partida_id}><td>{s.partida_id}</td><td>{s.pontos}</td></tr>)}</tbody></table>:
        <p>Nenhuma sessão sintética elegível.</p>}</section>}
  </main>;
}
