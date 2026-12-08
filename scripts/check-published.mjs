import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';

const site='https://miniverso-e7902ceb.base44.app';
const app=site+'/api/apps/6b178264ef00889de7902ceb';
const expected=(await readFile('dist/index.html','utf8')).match(/src="(\/assets\/index-[^"]+\.js)"/)?.[1];
assert.ok(expected,'A compilação precisa incluir o arquivo principal.');
for(const route of ['/','/admin','/projetos','/projeto-reciclaverso']) {
  const response=await fetch(site+route+'?build='+encodeURIComponent(expected),{signal:AbortSignal.timeout(20000)});
  assert.equal(response.status,200,route);
  assert.ok((await response.text()).includes(expected),'Compilação inesperada em '+route);
}
const response=await fetch(app+'/functions/syntheticTelemetry',{signal:AbortSignal.timeout(20000)});
assert.equal(response.status,200);
const data=await response.json();
assert.equal(data.origem,'SINTETICA');
assert.ok(Number.isSafeInteger(data.partidas) && data.partidas>=0);
assert.ok(data.partidas===0 ? data.maior_pontuacao===null : Number.isSafeInteger(data.maior_pontuacao));
console.log('Site, admin, portfólio e telemetria disponíveis na versão publicada.');
