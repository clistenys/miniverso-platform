import {catalogo} from './gerador.mjs';

export const categorias=Object.keys(catalogo);
const estados=['A','E','F','P','R'];
const contagem=()=>({N:0,A:0,E:0,F:0,P:0,R:0});
const matrizVazia=()=>categorias.map(()=>categorias.map(()=>0));
const taxa=(a,n)=>n?a/n:null;
export const versao='reciclaverso-analytics/1';
export function estatistica(values){
  const x=values.filter(Number.isFinite).sort((a,b)=>a-b), n=x.length;
  const media=n?x.reduce((a,b)=>a+b,0)/n:null;
  function quantil(p){if(!n)return null;const i=(n-1)*p;return x[Math.floor(i)]+(x[Math.ceil(i)]-x[Math.floor(i)])*(i%1)}
  return {n,media,mediana:quantil(.5),desvio:n>1?Math.sqrt(x.reduce((a,b)=>a+(b-media)**2,0)/(n-1)):null,min:n?x[0]:null,q1:quantil(.25),q3:quantil(.75),max:n?x[n-1]:null};
}
export function projetar({selo:s,indicadores:i,sha256}){
  const terminais=new Map(i.terminais.map(t=>[t.instancia,t]));
  const agarres=new Map();
  for(const e of s.eventos)if(e.tipo==='AGARRAMENTO'&&!agarres.has(e.instancia))agarres.set(e.instancia,e.t_ms);
  const residuos=i.apresentacoes.map(a=>{
    const t=terminais.get(a.instancia),g=agarres.get(a.instancia);
    return {instancia:a.instancia,categoria:a.categoria,modelo:a.modelo,estado:t?.estado??null,destino:t?.destino??null,
      apresentacao_ms:a.t_ms,primeiro_agarre_ms:g??null,desfecho_ms:t?.t_ms??null,
      ate_agarre_ms:g==null?null:g-a.t_ms,apos_agarre_ms:g==null||!t?null:t.t_ms-g,ate_desfecho_ms:t?t.t_ms-a.t_ms:null};
  });
  return {uuid:s.partida_id,sha256,data:s.criado_utc,origem:s.proveniencia,plataforma:s.plataforma??null,build:s.build??null,
    configuracao:s.configuracao??null,config:s.config_sha256,estado:s.integridade,cobertura:s.cobertura,
    qualidade:[...new Set([...i.qualidade.map(q=>q.motivo),...(i.qualidade_comercial==='DIVERGENTE'?['COMERCIAL_DIVERGENTE']:[])])],
    pontos:i.comercial.placar,deltas:i.comercial.soma_deltas,combo:i.comercial.maior_combo,duracao_ms:s.ultimo_t_ms,
    seed:s.semente,elegivel:i.elegivel,cientifica:false,residuos};
}
function calcular(rows){
  const c=contagem(),matriz=matrizVazia();
  for(const r of rows){
    c.N++;
    if(r.estado)c[r.estado]++;
    if(r.estado==='A'||r.estado==='E')matriz[categorias.indexOf(r.categoria)][categorias.indexOf(r.destino)]++;
  }
  const diagonal=matriz.reduce((s,row,i)=>s+row[i],0);
  if(diagonal!==c.A || matriz.flat().reduce((a,b)=>a+b,0)-diagonal!==c.E)throw Error('MATRIZ_INCONSISTENTE');
  return {...c,taxa:taxa(c.A,c.A+c.E),efetividade:taxa(c.A,c.N),descarte:taxa(c.P,c.N),matriz};
}
export function recortar(rows,f){return rows.filter(r=>(!f.categoria||r.categoria===f.categoria)&&(!f.modelo||r.modelo===f.modelo))}
export function analisar(records,f={}){
  const unicos=new Map(records.map(r=>[r.sha256,r]));
  const variantes=new Map();
  for(const r of unicos.values())variantes.set(r.uuid,(variantes.get(r.uuid)||0)+1);
  const opcoes={};
  for(const k of ['origem','plataforma','build','config','estado'])opcoes[k]=[...new Set([...unicos.values()].map(r=>r[k]).filter(Boolean))].sort();
  opcoes.qualidade=[...new Set([...unicos.values()].flatMap(r=>r.qualidade.length?r.qualidade:['Sem ressalvas']))].sort();
  const detalhes=new Map(),historico=[];
  for(const r of unicos.values()){
    if(['origem','plataforma','build','config','estado'].some(k=>f[k]&&r[k]!==f[k]))continue;
    const dia=r.data.slice(0,10);
    if((f.de&&dia<f.de)||(f.ate&&dia>f.ate))continue;
    if(f.qualidade&&!(r.qualidade.length?r.qualidade:['Sem ressalvas']).includes(f.qualidade))continue;
    const rows=recortar(r.residuos,f);
    if((f.categoria||f.modelo)&&!rows.length)continue;
    const {residuos,...base}=r;
    const {matriz,...contadores}=calcular(rows);
    const conflito=variantes.get(r.uuid)>1 || Boolean(r.conflito_origem);
    historico.push({...base,...contadores,conflito,elegivel:r.elegivel&&!conflito});
    detalhes.set(r.sha256,rows);
  }
  historico.sort((a,b)=>b.data.localeCompare(a.data)||a.sha256.localeCompare(b.sha256));
  const candidatos=historico.filter(r=>r.elegivel&&r.N>0);
  // O primeiro registro elegível mais recente define a coorte quando o filtro é amplo.
  const referencia=candidatos[0];
  const principal=candidatos.filter(r=>r.config===referencia.config&&r.origem===referencia.origem);
  const rows=principal.flatMap(r=>detalhes.get(r.sha256));
  const total=calcular(rows);
  function tabela(chave,ids){return ids.map(id=>{
    const rs=rows.filter(r=>r[chave]===id),{matriz,...c}=calcular(rs);
    return {[chave]:id,...c,interacao_ms:estatistica(rs.map(r=>r.ate_desfecho_ms)).media};
  })}
  const estatisticas=Object.fromEntries(['A','E','N','pontos','combo','efetividade','taxa','duracao_ms'].map(k=>[k,estatistica(principal.map(r=>r[k]))]));
  const intervalos=Object.fromEntries(['ate_agarre_ms','apos_agarre_ms','ate_desfecho_ms'].map(k=>[k,estatistica(rows.map(r=>r[k]))]));
  const periodos=new Map();
  for(const r of principal){
    const dia=r.data.slice(0,10),p=periodos.get(dia)??{dia,partidas:0,A:0,E:0,N:0};
    p.partidas++;p.A+=r.A;p.E+=r.E;p.N+=r.N;periodos.set(dia,p);
  }
  const serie=[...periodos.values()].sort((a,b)=>a.dia.localeCompare(b.dia)).map(p=>({...p,taxa:taxa(p.A,p.A+p.E),efetividade:taxa(p.A,p.N)}));
  const ids=rs=>new Set(rs.map(r=>r.uuid)).size;
  const validos=historico.filter(r=>!r.conflito);
  return {versao,opcoes,coorte:referencia?{origem:referencia.origem,config:referencia.config}:null,principal:principal.map(r=>r.sha256),
    inventario:{registros:historico.length,unicas:ids(historico),conflitos:ids(historico.filter(r=>r.conflito)),variantes:historico.filter(r=>r.conflito).length,
      concluidas:ids(validos.filter(r=>r.estado==='Regular')),interrompidas:ids(validos.filter(r=>r.estado==='InterrupcaoObservada')),elegiveis:candidatos.length,
      diagnosticos:validos.filter(r=>!r.elegivel).length,tecnicas:ids(historico.filter(r=>r.origem!=='gameplay_local')),convencionais:ids(historico.filter(r=>r.origem==='gameplay_local')),cientificas:0},
    total,estatisticas,intervalos,serie,categorias:tabela('categoria',categorias),modelos:tabela('modelo',Object.values(catalogo).flat()),historico};
}
export function detalhe(registro,f={}){
  const sessao=projetar(registro),rows=recortar(sessao.residuos,f);
  const ids=new Set(rows.map(r=>r.instancia));
  return {residuos:rows,...calcular(rows),eventos:registro.selo.eventos.filter(e=>(!f.modelo&&!f.categoria)||e.instancia==null||ids.has(e.instancia)),
    divergencias:registro.indicadores.qualidade_comercial,diagnosticos:registro.selo.diagnosticos,derivados_declarados:registro.selo.derivados??null};
}
