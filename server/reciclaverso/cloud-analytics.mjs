import {analisar,detalhe,projetar} from './analytics.mjs';
import {conferir,limite} from './validar.mjs';
import {sha} from './wire.mjs';
import spec from '../../docs/reciclaverso-mvp/openapi.json' with {type:'json'};

// Cache apenas das projeções imutáveis. Autorizações, conflitos e inventário são consultados a cada pedido.
const cache=new Map();
let custo=0;
function memorizar(digest,projecao){
  if(cache.has(digest))return;
  cache.set(digest,projecao);custo+=projecao.residuos.length;
  while(cache.size>100||custo>10000){
    const primeiro=cache.keys().next().value;custo-=cache.get(primeiro).residuos.length;cache.delete(primeiro);
  }
}
const json=(value,status=200)=>Response.json(value,{status,headers:{'Cache-Control':'private, no-store'}});
function base64(bytes){
  let raw='';
  for(let i=0;i<bytes.length;i+=8192)raw+=String.fromCharCode(...bytes.subarray(i,i+8192));
  return btoa(raw);
}
async function lerCorpo(req){
  const reader=req.body?.getReader(),chunks=[];let size=0;
  if(!reader)return new Uint8Array();
  while(true){
    const {done,value}=await reader.read();if(done)break;
    size+=value.length;if(size>limite){await reader.cancel();throw Object.assign(Error('LIMITE'),{status:413})}
    chunks.push(value);
  }
  const bytes=new Uint8Array(size);let offset=0;
  for(const chunk of chunks){bytes.set(chunk,offset);offset+=chunk.length}
  return bytes;
}
export async function atender(req,client){
  if(!req.headers.get('authorization'))return json({erro:'LOGIN'},401);
  let user;try{user=await client.auth.me()}catch{return json({erro:'LOGIN'},401)}
  if(user?.role!=='admin')return json({erro:'ADMIN'},403);
  const f=Object.fromEntries(new URL(req.url).searchParams);
  const entity=client.asServiceRole.entities.ReciclaversoSeal,files=client.asServiceRole.integrations.Core;
  async function haVariante(uuid,digest){
    for(let skip=0;;skip+=100){
      const page=await entity.filter({uuid},'id',100,skip,['digest']);
      if(page.some(r=>r.digest!==digest))return true;
      if(page.length<100)return false;
    }
  }
  try{
    if(req.method==='POST'){
      if(req.headers.get('content-type')?.split(';')[0]!=='application/json')return json({erro:'MIDIA'},415);
      const bytes=await lerCorpo(req),{selo}=conferir(bytes),digest=sha(bytes);
      const uuid=selo.partida_id;
      const existing=await entity.filter({digest},'id',1);
      if(existing.length){
        if(f.conflito==='1'&&!existing[0].conflito_origem)await entity.update(existing[0].id,{conflito_origem:true});
        return json({uuid,digest,estado:'Confirmada'});
      }
      const {file_uri}=await files.UploadPrivateFile({file:new File([bytes],digest+'.json',{type:'application/json'})});
      await entity.create({uuid,digest,original_uri:file_uri,conflito_origem:f.conflito==='1'});

      return json({uuid,digest,estado:f.conflito==='1'||await haVariante(uuid,digest)?'Conflito':'Persistida'},201);
    }
    if(req.method!=='GET')return json({erro:'METODO'},405);
    if(f.view==='openapi'){
      const schema={...spec,info:{title:'Reciclaverso · administração Base44',version:'analytics/1'},paths:{
        [new URL(req.url).pathname]:{
          get:{summary:'Consultar análises ou detalhes de um selo',security:[{sessaoBase44:[]}],parameters:[{in:'query',name:'view',schema:{enum:['analytics','detalhe','original','openapi']}},{in:'query',name:'digest',schema:{type:'string'}}],responses:{200:{description:'Consulta administrativa'},401:{description:'Login necessário'},403:{description:'Administrador necessário'}}},
          post:{summary:'Importar selo com o login administrativo',security:[{sessaoBase44:[]}],requestBody:spec.paths['/api/v1/reciclaverso/sessoes'].post.requestBody,responses:{201:{description:'Variante preservada'},200:{description:'Digest conhecido'},403:{description:'Administrador necessário'},422:{description:'Selo inválido'}}}
        }},components:{...spec.components,securitySchemes:{sessaoBase44:{type:'http',scheme:'bearer'}}}};
      return json(schema);
    }
    async function original(row){
      const {signed_url}=await files.CreateFileSignedUrl({file_uri:row.original_uri,expires_in:60});
      const response=await fetch(signed_url);if(!response.ok)throw Error('ARQUIVO');
      const bytes=new Uint8Array(await response.arrayBuffer());if(sha(bytes)!==row.digest)throw Error('INTEGRIDADE');
      return {bytes,sha256:row.digest,...conferir(bytes)};
    }
    if(['original','detalhe'].includes(f.view)){
      const [row]=await entity.filter({digest:f.digest},'id',1);
      if(!row)return json({erro:'AUSENTE'},404);
      const r=await original(row);
      if(f.view==='detalhe')return json(detalhe(r,f));
      const conflito=Boolean(row.conflito_origem)||await haVariante(row.uuid,row.digest);
      return json({partida_id:row.uuid,sha256:row.digest,selo:r.selo,indicadores:r.indicadores,bytes_base64:base64(r.bytes),conflito,elegivel_tecnicamente:r.indicadores.elegivel&&!conflito,elegivel_cientificamente:false});
    }
    const rows=new Map();
    for(let skip=0;;skip+=100){
      const page=await entity.list('id',100,skip);
      for(const r of page){if(!rows.has(r.digest)||r.conflito_origem)rows.set(r.digest,r)}
      if(page.length<100)break;
    }
    const registros=[],unique=[...rows.values()];
    for(let i=0;i<unique.length;i+=4){
      const grupo=await Promise.all(unique.slice(i,i+4).map(async r=>{
        const projecao=cache.get(r.digest)??projetar(await original(r));
        memorizar(r.digest,projecao);return {...projecao,conflito_origem:r.conflito_origem};
      }));
      registros.push(...grupo);
    }
    return json(analisar(registros,f));
  }catch(e){return json({erro:e.status&&e.status<500?e.message:'INDISPONIVEL'},e.status||503)}
}
