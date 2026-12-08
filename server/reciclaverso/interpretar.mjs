import {catalogo,planejar} from './gerador.mjs';
import {exigir as must} from './wire.mjs';
const has=(a,b)=>Object.hasOwn(a,b);

export function interpretar(s,cfg,reduzido=false) {
  const cut=cfg.duracao_ms-cfg.janela_ms;
  must(!/\D/.test(s.semente) && BigInt(s.semente)<(1n<<64n),'SEED_INVALIDA');
  const plan=planejar(s.semente,s.plano.length);
  const planoConfere=plan.every((m,i)=>m===s.plano[i]);
  must(planoConfere,'PLANO');
  const ids=new Set(), objetos=new Map(), episodios=new Set(), efeitos=new Set();
  const apresentacoes=[],terminais=[],qualidade=[];
  let paused=false,closed=false,window=false,next=0,last=0,fx=null,step=-1,stepTime=-1;
  let placar=0;
  let expected=null,combo=0,maxCombo=0,points=0;
  const bins=new Map();
  const counts={A:0,E:0,F:0,P:0,R:0};
  for(const [i,e] of s.eventos.entries()) {
    const k=e.tipo,t=e.t_ms,o=objetos.get(e.instancia);
    must(!closed && !ids.has(e.id) && e.id===i+1 && e.ordem===i+1 && t>=last && t<=cfg.duracao_ms,'ORDEM');
    ids.add(e.id);
    must((i===0)===(k==='INICIO_PARTIDA') && (i!==0||t===0),'INICIO');
    if(expected)must(k==='DESFECHO' && expected.id===e.resolucao_id && expected.obj===e.instancia && expected.t===t,'RESOLUCAO_PENDENTE');
    if(paused)must(t===last && ['RETOMADA','INTERRUPCAO','CANCELAMENTO_POSSE'].includes(k),'PAUSA');
    const cortePendente = window ? Infinity : cut;
    const expiracaoPendente = fx?.fim ?? Infinity;
    const marco = Math.min(cortePendente, expiracaoPendente);
    if (t >= marco) {
      const primeiroCorte = cortePendente <= expiracaoPendente;
      const tipoEsperado = primeiroCorte ? 'INICIO_JANELA_FINAL' : 'ENCERRAMENTO_EFEITO';
      if (k === 'INTERRUPCAO') {
        qualidade.push({motivo:'MARCO_SEM_COBERTURA', primeiro_marco:tipoEsperado, t_ms:marco});
      } else {
        must(t === marco && k === tipoEsperado, primeiroCorte ? 'CORTE_AUSENTE' : 'EXPIRACAO');
      }
    }
    if(t===cfg.duracao_ms)must(['DESFECHO','ENCERRAMENTO_EFEITO','ENCERRAMENTO_NORMAL','INTERRUPCAO'].includes(k),'LIMITE');
    if(has(e,'instancia') && k!=='GERACAO'){
      must(o && !o.done && !o.removido,'INSTANCIA');
      if(!['APRESENTACAO','APRESENTACAO_ECO_BOX'].includes(k))must(o.apresentado && o.tipo==='residuo','EXPOSICAO');
    }
    switch(k){
      case 'INICIO_PARTIDA': break;
      case 'PAUSA': paused=true;break;
      case 'RETOMADA': must(paused,'RETOMADA_ORFA');paused=false;break;
      case 'INICIO_JANELA_FINAL':
        must(!window && t===cut,'CORTE');window=true;
        for(const v of objetos.values())if(!v.apresentado)v.removido=true;
        break;
      case 'GERACAO': {
        must(!o && t<cut,'GERACAO');
        const residuo=e.objeto==='residuo';
        must(residuo ? e.posicao===next && next<plan.length : !has(e,'posicao'),'POSICAO');
        const modelo=residuo?s.plano[next++]:null;
        objetos.set(e.instancia,{tipo:e.objeto,modelo,apresentado:false,done:false,manipulado:false,episodio:null,liberacao:'sem_interacao',chao:null});
        break;
      }
      case 'APRESENTACAO': case 'APRESENTACAO_ECO_BOX':
        must(!o.apresentado && t<cut && (k==='APRESENTACAO')===(o.tipo==='residuo'),'APRESENTACAO');
        o.apresentado=true;
        if(o.tipo==='residuo') {
          o.categoria=Object.keys(catalogo).find(c=>catalogo[c].includes(o.modelo));
          apresentacoes.push({instancia:e.instancia,modelo:o.modelo,categoria:o.categoria,evento:e.id,t_ms:t,ordem:e.ordem});
        }
        break;
      case 'ACESSIBILIDADE':break;
      case 'AGARRAMENTO':
        must(o.episodio===null && !episodios.has(e.episodio),'AGARRE');
        episodios.add(e.episodio);o.episodio=e.episodio;o.manipulado=true;break;
      case 'CANCELAMENTO_POSSE':
        must(o.episodio===e.episodio,'CANCELAMENTO_ORFAO');
        o.episodio=null;o.liberacao='cancelamento_posse';
        if(e.cobertura_causa==='desconhecida')qualidade.push({motivo:'CAUSA_DESCONHECIDA',evento:e.id});
        break;
      case 'SOLTURA':case 'ARREMESSO':
        must(o.episodio===e.episodio && (k==='ARREMESSO')===(e.velocidade_m_s>=cfg.limiar_m_s),'LIBERACAO');
        o.episodio=null;o.liberacao=k;break;
      case 'CONTATO_CHAO':
        must(o.chao===null && o.episodio===null,'CONTATO');
        o.chao={t,origem:o.liberacao};break;
      case 'RECUPERACAO_CHAO':must(o.chao!==null,'RECUPERACAO');o.chao=null;break;
      case 'RESOLUCAO': {
        must(e.passo>=step && (e.passo!==step||t===stepTime) && t<cfg.duracao_ms,'PASSO');
        step=e.passo;stepTime=t;
        must(new Set(e.lixeiras).size===e.lixeiras.length,'LIXEIRA_REPETIDA');
        if(e.remocao_chao)must(o.chao && t-o.chao.t>=cfg.desaparecimento_ms,'REMOCAO_PRECOCE');
        must(e.lixeiras.length || e.descarte || e.remocao_chao,'SEM_CANDIDATO');
        if(!reduzido && e.lixeiras.length)must(e.destinos_fisicos?.length,'DESTINOS_AUSENTES');
        if(e.destinos_fisicos){
          for(const d of e.destinos_fisicos)must(reduzido || cfg.lixeiras.some(b=>b.id===d.id && b.categoria===d.categoria),'LIXEIRA_FORA_DA_CENA');
          must(e.destinos_fisicos.length>0 && new Set(e.destinos_fisicos.map(d=>d.id)).size===e.destinos_fisicos.length,'IDENTIDADE_LIXEIRA');
          const cats=new Set(e.destinos_fisicos.map(d=>d.categoria));
          must(cats.size===e.lixeiras.length && e.lixeiras.every(c=>cats.has(c)),'CATEGORIAS_LIXEIRAS');
          for(const d of e.destinos_fisicos){must(!bins.has(d.id)||bins.get(d.id)===d.categoria,'MAPA_LIXEIRAS');bins.set(d.id,d.categoria)}
        }
        if((e.destinos_fisicos?.length??e.lixeiras.length)>1){
          o.done=true;qualidade.push({instancia:e.instancia,evento:e.id,motivo:'DESTINO_AMBIGUO'});break;
        }
        const destino=e.lixeiras[0]??null;
        const estado=destino ? destino===o.categoria?'A':'E' : e.descarte?'P':'F';
        expected={obj:e.instancia,id:e.id,t,estado,destino};break;
      }
      case 'DESFECHO': {
        const r=e.estado;
        if(r==='R')must(t===cfg.duracao_ms && !has(e,'resolucao_id')&&!expected,'R_FORA_DO_FECHO');
        else must(expected?.estado===r && !has(e,'ativo_no_fecho'),'TERMINAL_INVALIDO');
        if(r==='R' && e.ativo_no_fecho!==true)qualidade.push({instancia:e.instancia,evento:e.id,motivo:'ATIVIDADE_FINAL_NAO_COMPROVADA'});
        terminais.push({instancia:e.instancia,evento:e.id,estado:r,t_ms:t,ordem:e.ordem,destino:expected?.destino??null,
          origem_queda:r==='F'?o.chao.origem:null,manipulado:o.manipulado,efeito:fx?.id??null});
        expected=null;o.done=true;counts[r]++;
        const delta=cfg.comercial[r]*(r==='A' && fx?cfg.comercial.multiplicador:1);
        points+=delta;placar=Math.max(0,placar+delta);
        if(r==='A'){combo++;maxCombo=Math.max(combo,maxCombo)}
        if(r==='E'){combo=0}

        break;
      }
      case 'ATIVACAO_EFEITO':case 'RENOVACAO_EFEITO': {
        const caixa=objetos.get(e.caixa);
        must(caixa?.tipo==='eco_box' && caixa.apresentado && !caixa.done,'CAIXA');
        must(k==='ATIVACAO_EFEITO' ? !fx&&!efeitos.has(e.efeito) : fx?.id===e.efeito,'EFEITO');
        caixa.done=true;efeitos.add(e.efeito);fx={id:e.efeito,fim:Math.min(t+cfg.efeito_ms,cfg.duracao_ms)};break;
      }
      case 'ENCERRAMENTO_EFEITO':must(fx?.id===e.efeito && t===fx.fim,'FIM_EFEITO');fx=null;break;
      case 'ENCERRAMENTO_NORMAL':
        for(const instancia of e.atividade_desconhecida??[]){
          const v=objetos.get(instancia);
          must(v?.tipo==='residuo' && v.apresentado && !v.done,'COBERTURA_INVALIDA');
          qualidade.push({instancia,evento:e.id,motivo:'ATIVIDADE_FINAL_DESCONHECIDA'});
          v.semCobertura=true;
        }
        must(t===cfg.duracao_ms && !fx && [...objetos.values()].every(v=>v.tipo!=='residuo'||!v.apresentado||v.done||v.semCobertura),'FECHAMENTO');
        closed=true;break;
      case 'INTERRUPCAO':closed=true;break;
    }
    last=t;
  }
  const final=s.eventos.at(-1).tipo;
  must(!counts.R || final==='ENCERRAMENTO_NORMAL','R_SEM_FIM_NORMAL');
  must(closed || !['Regular','InterrupcaoObservada'].includes(s.integridade),'INCOMPLETA');
  if(expected)qualidade.push({motivo:'RESOLUCAO_PENDENTE',instancia:expected.obj,evento:expected.id});
  if(!closed)qualidade.push({motivo:'RECUPERADA_SEM_FIM_OBSERVADO'});
  if(final==='INTERRUPCAO')qualidade.push({motivo:'INTERROMPIDA'});
  const comercial={soma_deltas:points,placar,combo,maior_combo:maxCombo,acertos:counts.A,erros:counts.E,perdidos:counts.F+counts.P};
  const informado=s.derivados?.comercial_local;
  const qualidade_comercial=informado ? Object.keys(comercial).every(k=>comercial[k]===informado[k])?'CONFERIDA':'DIVERGENTE' : 'AUSENTE';
  if(!apresentacoes.length)qualidade.push({motivo:'SEM_EXPOSICAO'});
  if(reduzido)qualidade.push({motivo:'CABECALHO_REDUZIDO'});
  if(s.cobertura!=='sem_lacuna_declarada')qualidade.push({motivo:s.cobertura});
  if(s.estado_outbox==='Quarentena')qualidade.push({motivo:'QUARENTENA'});
  const elegivel=final==='ENCERRAMENTO_NORMAL' && !qualidade.length;
  if(elegivel)must(apresentacoes.length===terminais.length,'RECONCILIACAO');
  const N=apresentacoes.length,C=counts.A+counts.E;
  return {N,...counts,C,proporcao_acertos:C?counts.A/C:null,efetividade:N?counts.A/N:null,
    apresentacoes,terminais,qualidade,elegivel,comercial,qualidade_comercial};
}
