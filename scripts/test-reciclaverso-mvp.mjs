import test from 'node:test';
import assert from 'node:assert/strict';
import {spawn} from 'node:child_process';
import {mkdtempSync,readFileSync,rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import {join} from 'node:path';
import {once} from 'node:events';
import {randomUUID,randomBytes,scryptSync} from 'node:crypto';
import {DatabaseSync} from 'node:sqlite';

import {sha,ler} from '../server/reciclaverso/wire.mjs';
import {planejar} from '../server/reciclaverso/gerador.mjs';

const exemplo=nome=>readFileSync(new URL('../docs/reciclaverso-mvp/'+nome,import.meta.url));
const regular=exemplo('partida-ci.json'),prefixo=exemplo('prefixo-ci.json');
const collection=JSON.parse(exemplo('Reciclaverso.postman_collection.json'));
const path='/api/v1/reciclaverso/sessoes';
test('Backend Next.js em loopback com banco isolado',async t=>{
  const dir=mkdtempSync(join(tmpdir(),'miniverso-mvp-'));
  process.env.MINIVERSO_DATA_DIR=dir;
  const {database}=await import('../server/database.mjs');
  const db=database(),password=randomBytes(32).toString('hex'),salt=randomBytes(16).toString('hex');
  db.prepare('INSERT INTO admin VALUES(1,?,?,?)').run('admin',salt,scryptSync(password,salt,64).toString('hex'));
  const child=spawn(process.execPath,['--input-type=module','-e',`
    import next from 'next';
    import {createServer} from 'node:http';
    const app=next({dev:false,hostname:'127.0.0.1'});
    await app.prepare();
    const server=createServer(app.getRequestHandler());
    server.listen(0,'127.0.0.1',()=>process.send(server.address().port));
  `],{stdio:['ignore','inherit','inherit','ipc'],windowsHide:true});
  const fim=once(child,'exit');
  const porta=await Promise.race([once(child,'message').then(([porta])=>porta),fim.then(()=>{throw Error('Next encerrou durante a inicialização')})]);
  const origin='http://127.0.0.1:'+porta,url=origin+path;
  const post=(body,headers={})=>fetch(url,{method:'POST',headers:{'Content-Type':'application/json',...headers},body});
  async function check(body,code){
    const res=await post(body),ack=await res.json();assert.equal(res.status,code,JSON.stringify(ack));
    assert.equal(ack.sha256,sha(body));assert.equal(ack.partida_id,JSON.parse(body).partida_id);
    console.log('POST',path,code,ack.estado,ack.partida_id,ack.sha256);
  }
  try{
    await t.test('No Auth, fixture de CI e reenvio byte a byte',async()=>{
      assert.equal(collection.item[0].request.auth.type,'noauth');
      assert.ok(Buffer.from(collection.item[0].request.body.raw).equals(prefixo));
      await check(prefixo,201);await check(regular,201);await check(regular,200);
    });
    await t.test('Novo UUID, seed, snapshot e gameplay local declarados no corpo',async()=>{
      const s=JSON.parse(regular);
      s.partida_id=randomUUID();s.semente=randomBytes(8).readBigUInt64BE().toString();s.plano=planejar(s.semente,s.plano.length);
      s.proveniencia='gameplay_local';s.configuracao=s.parametros.perfil='mvp-config-nova/1';
      s.parametros.esteiras[0].velocidade_m_s=1.125;s.eventos=s.eventos.slice(0,1);
      s.eventos.push({tipo:'INTERRUPCAO',id:2,ordem:2,t_ms:300});
      s.integridade='InterrupcaoObservada';s.cobertura='parcial';s.ultimo_t_ms=300;delete s.derivados;
      const original=JSON.stringify(s);
      s.config_sha256=sha(ler(Buffer.from(original)).configBytes);
      const bytes=Buffer.from(JSON.stringify(s));await check(bytes,201);await check(bytes,200);
      s.plano.reverse();assert.equal((await post(JSON.stringify(s))).status,422);
    });
    await t.test('Conflito preservado, JSON inválido, digest incorreto e limite',async()=>{
      const variante=Buffer.concat([regular,Buffer.from('\n')]);
      await check(variante,409);
      const reenvio=await post(variante);
      assert.equal(reenvio.status,200);
      assert.equal((await reenvio.json()).conflito,true);
      assert.equal((await post('{')).status,400);
      assert.equal((await post(Buffer.alloc(262145))).status,413);
      const s=JSON.parse(prefixo);s.config_sha256='0'.repeat(64);
      assert.equal((await post(JSON.stringify(s))).status,422);
      assert.equal((await post(prefixo,{'content-type':'text/plain'})).status,415);
    });
    await t.test('Consulta, Swagger e exportação com o login real do admin',async()=>{
      for(const v of ['','?view=openapi','?view=exportar'])assert.equal((await fetch(url+v)).status,401);
      const login=await fetch(origin+'/api/admin/session',{method:'POST',headers:{origin,'content-type':'application/json'},body:JSON.stringify({username:'admin',password})});
      assert.equal(login.status,200);const cookie=login.headers.get('set-cookie').split(';')[0];
      const get=s=>fetch(url+s,{headers:{cookie}});
      const spec=await (await get('?view=openapi')).json();assert.deepEqual(spec.paths[path].post.security,[]);
      const rows=(await (await get('?view=exportar')).text()).trim().split('\n').map(s=>JSON.parse(s));
      assert.equal(rows.length,4);assert.ok(rows.every(r=>!r.elegivel_cientificamente && sha(Buffer.from(r.bytes_base64,'base64'))===r.sha256));
      assert.equal(rows.filter(r=>r.conflito && !r.elegivel_tecnicamente).length,2);
      const quest=rows.find(r=>r.sha256===sha(regular));assert.equal(quest.indicadores.N,67);
      const recovered=rows.find(r=>r.sha256===sha(prefixo));assert.equal(recovered.elegivel_tecnicamente,false);
      assert.equal((await (await get('')).json()).sessoes.length,4);
      const disk=new DatabaseSync(join(dir,'portfolio.sqlite'),{readOnly:true});
      try{assert.ok(Buffer.from(disk.prepare('SELECT original FROM reciclaverso_sessoes WHERE digest=?').get(sha(regular)).original).equals(regular));}
      finally{disk.close()}
    });
  }finally{
    child.kill();await fim;db.close();rmSync(dir,{recursive:true,force:true});

  }
});
