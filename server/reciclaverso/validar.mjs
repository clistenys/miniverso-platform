import Ajv from 'ajv/dist/2020.js';
import {exigir,ler,sha} from './wire.mjs';
import {interpretar} from './interpretar.mjs';
import {catalogo} from './gerador.mjs';
import schema from './selo.schema.json' with {type:'json'};
export const limite=256*1024;
const shape=new Ajv({strictRequired:false,allowUnionTypes:true}).compile(schema);
export function conferir(bytes){
  const {selo:s,configBytes}=ler(bytes);
  exigir(shape(s),'ESQUEMA');
  exigir(sha(configBytes)===s.config_sha256,'DIGEST_CONFIG');
  const p=s.parametros;
  const curta=!Array.isArray(p.modelos);
  if(curta){
    // Com o cabeçalho reduzido, só interpretar fatos independentes de calibração.
    exigir(s.eventos.every(e=>['INICIO_PARTIDA','GERACAO','APRESENTACAO','AGARRAMENTO','PAUSA','RETOMADA','CANCELAMENTO_POSSE'].includes(e.tipo)),'CONFIG_INSUFICIENTE');
  }else{
    exigir(p.duracao_ms===150000 && p.janela_ms>0 && p.janela_ms<p.duracao_ms &&
      p.efeito_ms>0 && p.desaparecimento_ms>=0 && p.limiar_m_s>=0 &&
      p.passo_fisico_s>0 && p.intervalo_residuo_ms>0 && p.intervalo_caixa_ms>0 &&
      p.comercial.multiplicador>0 && p.comercial.combo_quebra==='E' &&
      p.comercial.piso_hud==='zero_apos_cada_delta_provisorio','CONFIG_DOMINIO');
    exigir(p.quantidade_planejada===s.plano.length && p.perfil===s.configuracao && p.versao_pontos===s.regra_pontos,'IDENTIDADE_CONFIG');
    exigir(p.modelos.length===14 && new Set(p.modelos.map(x=>x.modelo)).size===14 &&
      p.modelos.every(x=>p.catalogo[x.prefab]===x.modelo && catalogo[x.categoria]?.includes(x.modelo)),'CATALOGO');
    exigir(new Set(p.lixeiras.map(x=>x.id)).size===p.lixeiras.length,'MAPA_LIXEIRAS');
  }
  const last=s.eventos.at(-1),regular=last.tipo==='ENCERRAMENTO_NORMAL',interrompida=last.tipo==='INTERRUPCAO';
  exigir(last.t_ms===s.ultimo_t_ms,'ULTIMO_TEMPO');
  const damage=!['Regular','InterrupcaoObservada','PrefixoRecuperado'].includes(s.integridade);
  exigir(damage===(s.estado_outbox==='Quarentena'),'ESTADO_OUTBOX');
  if(!damage)exigir(s.integridade===(regular?'Regular':interrompida?'InterrupcaoObservada':'PrefixoRecuperado'),'INTEGRIDADE');
  const gap=damage || s.diagnosticos.length || s.eventos.some(e=>e.atividade_desconhecida?.length || e.destinos_fisicos?.length>1 || e.cobertura_causa==='desconhecida');
  exigir(s.cobertura===(gap?'com_lacunas':regular?'sem_lacuna_declarada':'parcial'),'COBERTURA');
  for(const d of s.diagnosticos)exigir(d.apos_ordem<=s.eventos.length && (d.apos_ordem===0||d.t_ms>=s.eventos[d.apos_ordem-1].t_ms),'CURSOR_DIAGNOSTICO');
  const indicadores=interpretar(s,curta?{duracao_ms:150000,janela_ms:0}:p,curta);
  return {selo:s,indicadores};
}
