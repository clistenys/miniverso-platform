import test from 'node:test';
import assert from 'node:assert/strict';
import {mkdtempSync, rmSync} from 'node:fs';
import {tmpdir} from 'node:os';
import path from 'node:path';
import {randomUUID,createHash} from 'node:crypto';
import {Readable} from 'node:stream';
import {syntheticRun} from '../server/synthetic-run.mjs';

test('Ingestão sintética, proteção da escrita, reenvio e exclusão por conflito', async () => {
  const temp = mkdtempSync(path.join(tmpdir(),'miniverso-demo-'));
  process.env.MINIVERSO_DATA_DIR = temp;
  process.env.MINIVERSO_TELEMETRY_TOKEN = randomUUID();
  const {default:handler} = await import('../pages/api/telemetria/reciclaverso/v1.js');
  const {database} = await import('../server/database.mjs');
  const session=randomUUID();
  database().prepare("INSERT INTO sessions VALUES (?,?)").run(createHash("sha256").update(session).digest("hex"),Date.now()+60000);
  async function request(method, body='', token=process.env.MINIVERSO_TELEMETRY_TOKEN,admin=false,query={}) {
    const req = Readable.from([Buffer.from(body)]);
    Object.assign(req,{method,query,cookies:admin?{miniverso_admin:session}:{},headers:{'content-type':'application/json',authorization:'Bearer '+token}});
    const res = {code:200,setHeader(){},status(code){this.code=code;return this;},json(data){return {code:this.code,data};}};
    return handler(req,res);
  }
  try {
    const id = randomUUID();
    assert.equal((await request('GET')).code,401);
    assert.equal((await request('GET','',undefined,false,{view:'openapi'})).code,401);
    const spec=(await request('GET','',undefined,true,{view:'openapi'})).data;
    assert.equal(spec.openapi,'3.1.0');
    const example=spec.paths['/api/telemetria/reciclaverso/v1'].post.requestBody.content['application/json'].example;
    assert.deepEqual(example,syntheticRun(example.partida_id,example.semente));
    const first = syntheticRun(id,0);
    const raw = JSON.stringify(first);
    assert.equal((await request('GET','',undefined,true)).data.maior_pontuacao,null);
    assert.equal((await request('POST',raw,'incorrect')).code,401);
    assert.equal((await request('POST',raw)).code,201);
    assert.equal((await request('POST',raw)).code,200);
    assert.equal((await request('GET','',undefined,true)).data.partidas,1);
    assert.equal((await request('GET','',undefined,true)).data.maior_pontuacao,100);
    for (const extra of [{jogador:'exemplo'},{origem:'REAL'},{semente:null},{eventos:[]},
      {resultado_comercial:{...first.resultado_comercial,pontos:999}}]) {
      assert.equal((await request('POST',JSON.stringify({...first,...extra}))).code,422);
    }
    assert.equal((await request('POST','{"origem":"REAL",'+raw.slice(1))).code,422);
    assert.equal((await request('POST',JSON.stringify(syntheticRun(id,1)))).code,409);
    assert.equal((await request('POST',raw)).code,409);
    const summary = (await request('GET','',undefined,true)).data;
    assert.deepEqual(Object.keys(summary).sort(),['maior_pontuacao','origem','partidas','regra','sessoes']);
    assert.equal(summary.partidas,0);
    assert.equal(database().prepare('SELECT COUNT(*) AS n FROM demo_conflicts').get().n,1);
  } finally {
    database().close();
    rmSync(temp,{recursive:true,force:true});
  }
});
