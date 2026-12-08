import {syntheticRun, profile, scoreRule} from './profile.ts';

const string={type:'string'};
const integer={type:'integer'};
const uuid={type:'string',format:'uuid',description:'UUID v4 gerado para a partida.'};
const literal=value=>({type:'string',enum:[value]});
const object=properties=>({type:'object',properties,required:Object.keys(properties),additionalProperties:false});
const array=items=>({type:'array',items});
const json=schema=>({'application/json':{schema}});
const response=(description,schema)=>({description,content:json(schema)});
const example=syntheticRun('11111111-1111-4111-8111-111111111111',0);
const category={type:'string',enum:['papel','plastico','metal','vidro','organico']};
function event(tipo,fields={}) {
  return object({evento_id:string,ordem:integer,tipo:literal(tipo),t_ms:integer,...fields});
}
const run=object({
  contrato:literal(example.contrato),experiencia:literal('reciclaverso'),origem:literal('SINTETICA'),
  fase:literal('sintetica'),perfil:literal(profile),versao_app:literal(example.versao_app),
  partida_id:uuid,semente:{type:'integer',minimum:0,maximum:255},
  eventos:array({oneOf:[event('INICIO_PARTIDA'),event('APRESENTACAO',{residuo_id:string,modelo:string,categoria:category,objeto_tipo:literal('RESIDUO')}),
    event('AGARRAMENTO',{residuo_id:string}),event('ARREMESSO',{residuo_id:string}),
    event('DESFECHO',{residuo_id:string,estado:{type:'string',enum:['A','E','F','P','R']},destino:{oneOf:[category,{type:'null'}]}}),
    event('INICIO_JANELA_FINAL'),event('ENCERRAMENTO_NORMAL')]}),
  resultado_comercial:object({pontos:integer,regra:literal(scoreRule),fechamento:string})
});
const receipt=object({partida_id:uuid,sha256:{type:'string',pattern:'^[0-9a-f]{64}$'},estado:string});
const error=object({estado:string});
const summary=object({partidas:integer,maior_pontuacao:{type:['integer','null']},origem:literal('SINTETICA'),
  regra:literal(scoreRule),sessoes:array(object({partida_id:uuid,pontos:integer}))});

export function telemetrySpec(path,cloud) {
  return {openapi:'3.1.0',info:{title:'Telemetria do Reciclaverso',version:'1.0-demo',
    description:'Integração de demonstração. Cada entrega deve reproduzir a sessão do simulador para o UUID e a seed informados.'},
    components:{securitySchemes:{
      administrador:cloud?{type:'http',scheme:'bearer'}:{type:'apiKey',in:'cookie',name:'miniverso_admin'},
      simulador:cloud?{type:'apiKey',in:'header',name:'X-Telemetry-Token'}:{type:'http',scheme:'bearer'}}},
    paths:{[path]:{
      get:{summary:'Consultar sessões e pontuações elegíveis',security:[{administrador:[]}],
        responses:{200:response('Resultados sintéticos privados',summary),401:response('Sessão inválida',error),403:response('Permissão insuficiente',error)}},
      post:{summary:'Enviar sessão sintética',security:[{simulador:[]}],
        description:'Máximo de 32 KiB. Use a serialização do simulador. Reenvie os mesmos bytes para confirmar uma entrega.',
        requestBody:{required:true,content:{'application/json':{schema:run,example}}},
        responses:{200:response('Entrega já confirmada',receipt),201:response('Sessão registrada',receipt),409:response('Conflito para o mesmo UUID',receipt),
          400:response('JSON inválido',error),401:response('Credencial inválida',error),413:response('Carga muito grande',error),
          415:response('Formato inválido',error),422:response('Registro fora do perfil sintético',error),503:response('Ingestão desabilitada',error)}}
    }}};
}
