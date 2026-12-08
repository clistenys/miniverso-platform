import {useState} from 'react';
import {Grafico,histograma,nome,num} from './Charts';
const outcomes=['A','E','F','P','R'];
const cats=['papel','plastico','metal','vidro','organico'];
export function Tabela({rows,cols,labels={},render={}}){
  return <div className="an-scroll"><table><thead><tr>{cols.map(k=><th key={k}>{labels[k]||nome(k)}</th>)}</tr></thead><tbody>{rows.map((r,i)=><tr key={r.sha256||i}>{cols.map(k=><td key={k}>{render[k]?render[k](r):num(r[k],k)}</td>)}</tr>)}</tbody></table>{!rows.length&&<p>Nenhum registro neste recorte.</p>}</div>;
}
export function Cards({items}){
  return <div className="an-cards">{items.map(([label,value])=><div key={label}><span>{label}</span><strong>{value}</strong></div>)}</div>;
}
export function Geral({a}){
  const i=a.inventario,t=a.total,s=a.estatisticas;
  return <><Cards items={[['Partidas únicas',i.unicas],['Concluídas',i.concluidas],['Interrompidas',i.interrompidas],['Elegíveis técnicas',i.elegiveis]]}/>
    <p className="an-muted">{i.registros} registros · {i.conflitos} UUIDs conflitantes ({i.variantes} variantes) · {i.diagnosticos} diagnósticos · {i.tecnicas} técnicas · {i.convencionais} convencionais · {i.cientificas} observações científicas autorizadas</p>
    <h3>Indicadores da coorte</h3><Cards items={['N',...outcomes,'taxa','efetividade'].map(k=>[nome(k),num(t[k],k)]).concat([['Pontuação média',num(s.pontos.media)],['Maior pontuação',num(s.pontos.max)],['Maior combo',num(s.combo.max)]])}/>
    <div className="an-grid"><Grafico titulo="Distribuição dos desfechos" x="nome" data={outcomes.map(k=>({nome:k,Resíduos:t[k]}))} series={['Resíduos']}/>
      <Grafico titulo="Desfechos por categoria" x="categoria" data={a.categorias} series={outcomes} stack/>
      <Grafico titulo="Partidas por dia · UTC" x="dia" data={a.serie} series={['partidas']}/>
      <Grafico titulo="Evolução diária · %" x="dia" tipo="linha" data={a.serie.map(p=>({...p,taxa:p.taxa==null?null:p.taxa*100,efetividade:p.efetividade*100}))} series={['taxa','efetividade']}/></div></>;
}
function Estatisticas({stats}){
  const keys=['media','mediana','desvio','min','q1','q3','max'];
  return <Tabela rows={Object.entries(stats).map(([k,v])=>({indicador:nome(k),n:v.n,...Object.fromEntries(keys.map(j=>[j,num(v[j],k)]))}))} cols={['indicador','n',...keys]} labels={{indicador:'Indicador',n:'n válido',media:'Média',mediana:'Mediana',desvio:'DP amostral',min:'Mín.',q1:'Q1',q3:'Q3',max:'Máx.'}}/>;
}
export function Desempenho({a}){
  const [metrica,escolher]=useState('pontos');
  const faixa=a.estatisticas[metrica];
  const pos=v=>faixa.max===faixa.min?50:100*(v-faixa.min)/(faixa.max-faixa.min);
  const hashes=new Set(a.principal),rows=a.historico.filter(r=>hashes.has(r.sha256));
  const freq=new Map();for(const r of rows)for(const k of ['A','E']){const p=freq.get(r[k])||{quantidade:r[k],A:0,E:0};p[k]++;freq.set(r[k],p)}
  return <><h3>Estatísticas por partida</h3><Estatisticas stats={a.estatisticas}/>
    <article className="an-panel"><div className="an-row"><h3>Distribuição por quartis</h3><label>Indicador <select value={metrica} onChange={e=>escolher(e.target.value)}>{Object.keys(a.estatisticas).map(k=><option key={k} value={k}>{nome(k)}</option>)}</select></label></div>
    {faixa.n?<><div className="an-box" role="img" aria-label={nome(metrica)+', mediana '+num(faixa.mediana,metrica)}><span style={{left:pos(faixa.q1)+'%',width:Math.max(0.3,pos(faixa.q3)-pos(faixa.q1))+'%'}}/><i style={{left:pos(faixa.mediana)+'%'}}/></div><div className="an-row"><span>Mín. {num(faixa.min,metrica)}</span><span>Mediana {num(faixa.mediana,metrica)}</span><span>Máx. {num(faixa.max,metrica)}</span></div></>:<p>Sem observações válidas.</p>}</article>
    <p className="an-muted">Taxa agregada A/(A+E): {num(a.total.taxa,'taxa')}. Média das taxas individuais: {num(a.estatisticas.taxa.media,'taxa')}. Os quartis descrevem a distribuição por partida.</p>
    <div className="an-grid"><Grafico titulo="Histograma da pontuação HUD" data={histograma(rows.map(r=>r.pontos))} x="faixa" series={['Partidas']}/>
    <Grafico titulo="Distribuição de acertos e erros · partidas" data={[...freq.values()].sort((a,b)=>a.quantidade-b.quantidade)} x="quantidade" series={['A','E']}/>
    <Grafico titulo="Acertos (x) × erros (y)" data={rows} x="A" series={['E']} tipo="scatter"/>
    <Grafico titulo="Acertos e erros por dia · UTC" data={a.serie} x="dia" series={['A','E']} tipo="linha"/></div>
    <h3>Intervalos observados</h3><Estatisticas stats={a.intervalos}/><p className="an-muted">Tempos de gameplay efetivo incluem espera e movimento físico. Cada intervalo exige os dois acontecimentos observados.</p></>;
}
export function Matriz({matriz}){
  const [percent,set]=useState(false);
  return <article className="an-panel"><div className="an-row"><h3>Matriz de confusão</h3><button onClick={()=>set(!percent)}>{percent?'Mostrar contagens':'Mostrar % por linha'}</button></div><p>Linhas: categoria do resíduo. Colunas: lixeira utilizada.</p><div className="an-scroll"><table><thead><tr><th>Origem ↓ / Destino →</th>{cats.map(c=><th key={c}>{nome(c)}</th>)}<th>Total (n)</th></tr></thead><tbody>{matriz.map((row,i)=>{
    const n=row.reduce((a,b)=>a+b,0);return <tr key={i}><th>{nome(cats[i])}</th>{row.map((v,j)=><td key={j} className={i===j?'an-diag':v?'an-miss':''}>{percent?num(n?v/n:null,'taxa'):v}</td>)}<td>{n}</td></tr>})}</tbody><tfoot><tr><th>Total (n)</th>{cats.map((_,j)=><td key={j}>{matriz.reduce((n,row)=>n+row[j],0)}</td>)}<td>{matriz.flat().reduce((n,v)=>n+v,0)}</td></tr></tfoot></table></div></article>;
}
export function Classificacao({a}){
  return <><Matriz matriz={a.total.matriz}/>{['categorias','modelos'].map((key,i)=>{
    const id=i?'modelo':'categoria';return <section key={key}><h3>Resultados por {id}</h3><Grafico titulo={'Desfechos por '+id} x={id} data={a[key]} series={outcomes} stack/>
    <Tabela rows={a[key]} cols={[id,'N',...outcomes,'taxa','efetividade','descarte','interacao_ms']} labels={{categoria:'Categoria',modelo:'Modelo',descarte:'P/N',interacao_ms:'Apresentação → desfecho (ms)'}}/></section>})}</>;
}
export function Partidas({a,abrir,detail}){
  const [page,setPage]=useState(0),[order,setOrder]=useState('recente');
  const rows=[...a.historico].sort((a,b)=>order==='pontos'?b.pontos-a.pontos:order==='antiga'?a.data.localeCompare(b.data):b.data.localeCompare(a.data));
  const last=Math.max(0,Math.ceil(rows.length/10)-1),p=Math.min(page,last);
  return <><div className="an-row"><h3>Histórico de partidas</h3><label>Ordenar <select value={order} onChange={e=>{setOrder(e.target.value);setPage(0)}}><option value="recente">Mais recentes</option><option value="antiga">Mais antigas</option><option value="pontos">Maior pontuação</option></select></label></div>
    <Tabela rows={rows.slice(10*p,10*p+10)} cols={['uuid','data','origem','plataforma','build','config','estado','N',...outcomes,'pontos','combo','qualidade']} labels={{uuid:'Partida',data:'Data UTC',origem:'Origem',plataforma:'Plataforma',config:'Configuração',estado:'Estado',qualidade:'Qualidade'}} render={{uuid:r=><button onClick={()=>abrir(r)} title={r.uuid}>{r.uuid.slice(0,8)}…</button>,config:r=><span title={r.config}>{r.configuracao||'Reduzida'} · {r.config.slice(0,8)}</span>,qualidade:r=>[r.conflito?'CONFLITO':'',...r.qualidade].filter(Boolean).join(', ')||'Sem ressalvas'}}/>
    <div className="an-row"><button disabled={!p} onClick={()=>setPage(p-1)}>Anterior</button><span>{p+1} / {last+1}</span><button disabled={p>=last} onClick={()=>setPage(p+1)}>Próxima</button></div>
    {detail&&<article className="an-panel"><h3>Detalhes da partida</h3>{detail.loading?'Carregando…':detail.error?'Falha ao abrir a partida.':<><p>{detail.row.uuid} · {detail.row.origem} · {detail.row.estado}</p><p>HUD {detail.row.pontos} · Soma dos deltas {detail.row.deltas} · Combo máximo {detail.row.combo} · {detail.row.conflito?'UUID conflitante':'UUID sem conflito'}</p>
    <Matriz matriz={detail.data.matriz}/><details><summary>Resíduos apresentados ({detail.data.N})</summary><Tabela rows={detail.data.residuos} cols={['instancia','modelo','categoria','destino','estado','ate_desfecho_ms']}/></details>
    <details><summary>Acontecimentos ({detail.data.eventos.length})</summary><pre>{JSON.stringify(detail.data.eventos,null,2)}</pre></details><details><summary>Indicadores, proveniência e divergências</summary><pre>{JSON.stringify({registro:detail.row,comparacao:detail.data.divergencias,diagnosticos:detail.data.diagnosticos,declarado:detail.data.derivados_declarados},null,2)}</pre></details></>}</article>}</>;
}
