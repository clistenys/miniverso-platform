import {useState} from 'react';

export default function ScoreDashboard({initial,url='/api/telemetria/reciclaverso/v1'}) {
  const [summary,setSummary] = useState(initial);
  const [state,setState] = useState(initial ? 'ready' : 'error');
  async function refresh() {
    setState('loading');
    try {
      const response = await fetch(url, {cache:'no-store'});
      if (!response.ok) throw Error();
      setSummary(await response.json());
      setState('ready');
    } catch { setState('error'); }
  }
  return <section className="sec score-panel" aria-labelledby="score-title"><div className="container sec-grid">
    <div className="sec-label">Dados sintéticos</div>
    <div className="sec-body">
      <h2 id="score-title">Pontuações do Reciclaverso</h2>
      <div aria-live="polite">
        {summary?.partidas > 0 && <dl className="score-values">
          <div><dt>Partidas de teste</dt><dd>{summary.partidas.toLocaleString('pt-BR')}</dd></div>
          <div><dt>Maior pontuação</dt><dd>{summary.maior_pontuacao.toLocaleString('pt-BR')} <small>pts</small></dd></div>
        </dl>}
        {summary?.partidas === 0 && <p>Ainda não há pontuações de teste.</p>}
        {state === 'error' && <p>Não foi possível atualizar as pontuações.</p>}
      </div>
      <button className="score-refresh" onClick={refresh} disabled={state === 'loading'}>
        {state === 'loading' ? 'Atualizando…' : 'Atualizar pontuações'}
      </button>
    </div>
  </div></section>;
}
