import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import ExcelJS from 'exceljs';
import {analisar,detalhe,estatistica,projetar} from '../server/reciclaverso/analytics.mjs';
import {sha} from '../server/reciclaverso/wire.mjs';
import {conferir} from '../server/reciclaverso/validar.mjs';
import {conjuntosBase,csv,xlsx,importarArquivo} from '../components/analytics/export.mjs';
import {atender} from '../base44/functions/reciclaversoAnalytics/runtime.js';
const bytes=readFileSync(new URL('../docs/reciclaverso-mvp/partida-ci.json',import.meta.url));
const registro={...conferir(bytes),sha256:sha(bytes)},r=projetar(registro);
const a=analisar([r]);
test('Fixture de CI: coorte, reconciliação, matriz, filtros e intervalos',()=>{
 const {A,E,F,P,R,N,matriz}=a.total;
 assert.deepEqual([A,E,F,P,R,N],[9,4,5,49,0,67]);assert.equal(matriz.flat().reduce((a,b)=>a+b),13);
 assert.equal(matriz.reduce((n,row,i)=>n+row[i],0),9);assert.equal(a.total.taxa,9/13);assert.equal(a.total.efetividade,9/67);
 assert.equal(a.estatisticas.pontos.media,75);assert.equal(r.deltas,-525);assert.equal(a.inventario.cientificas,0);
 assert.equal(estatistica([null]).n,0);assert.equal(estatistica([1]).desvio,null);assert.equal(estatistica([1,2,3]).desvio,1);
 assert.equal(analisar([]).total.taxa,null);
 for(const c of a.categorias){const filtrado=analisar([r],{categoria:c.categoria});assert.equal(filtrado.total.N,c.N);assert.equal(detalhe(registro,{categoria:c.categoria}).N,c.N)}
 assert.equal(analisar([r],{de:'2100-01-01'}).historico.length,0);
 // Variante e segunda configuração exclusivamente sintéticas para exercício de seleção.
 const conflict=analisar([r,{...r,sha256:'variante',origem:'fixture_logica_sintetica'}],{origem:r.origem});
 assert.equal(conflict.principal.length,0);assert.equal(conflict.inventario.conflitos,1);
 assert.equal(analisar([r,{...r,uuid:'outra',sha256:'outro',config:'outra'}]).principal.length,1);
});
test('CSV/Excel: aspas, fórmulas, seed uint64 textual, matriz e nove abas',async()=>{
 const tables=conjuntosBase(a,{});tables.Partidas.push({seed:'18446744073709551615',build:'=1+1'});tables.Eventos=registro.selo.eventos;
 assert.match(csv([{valor:'=1+1',texto:'a;"b"'}]),/"'=1\+1";"a;""b"""/);
 const book=new ExcelJS.Workbook();await book.xlsx.load(await xlsx(tables,Object.keys(tables)));
 assert.equal(book.worksheets.length,9);
 const sheet=book.getWorksheet('Partidas');const keys=sheet.getRow(1).values;
 assert.equal(sheet.getRow(3).getCell(keys.indexOf('seed')).value,'18446744073709551615');
 assert.equal(sheet.getRow(3).getCell(keys.indexOf('build')).type,ExcelJS.ValueType.String);
});
test('Função compilada Base44: login, importação, repetição, conflito e leitura privada com adaptador local',async()=>{
 const rows=[],blobs=new Map();const entity={
  list:async(_sort,n,skip)=>rows.slice(skip,skip+n),
  filter:async(f)=>rows.filter(r=>Object.entries(f).every(([k,v])=>r[k]===v)),
  create:async r=>rows.push({...r,id:String(rows.length)}),update:async(id,r)=>Object.assign(rows.find(x=>x.id===id),r)};
 const core={UploadPrivateFile:async({file})=>{const uri=sha(new Uint8Array(await file.arrayBuffer()));blobs.set(uri,file);return {file_uri:uri}},
 CreateFileSignedUrl:async({file_uri})=>({signed_url:URL.createObjectURL(blobs.get(file_uri))})};
 const client={auth:{me:async()=>({role:'admin'})},asServiceRole:{entities:{ReciclaversoSeal:entity},integrations:{Core:core}}};
 const call=(method,body,auth=true,view='analytics')=>atender(new Request('https://example.invalid/?view='+view,{method,body,headers:{...(auth?{Authorization:'Bearer fixture'}:{}),'Content-Type':'application/json'}}),client);
 assert.equal((await call('POST',bytes,false)).status,401);assert.equal((await call('GET',undefined,false)).status,401);
 client.auth.me=async()=>({role:'user'});assert.equal((await call('POST',bytes)).status,403);client.auth.me=async()=>({role:'admin'});
 const raw=new File([JSON.stringify({bytes_base64:bytes.toString('base64'),partida_id:r.uuid,sha256:r.sha256})],'original.ndjson');
 assert.equal(await importarArquivo(raw,async b=>assert.equal((await call('POST',b)).status,201)),1);
 assert.equal((await call('POST',bytes)).status,200);assert.equal(rows.length,1);
 const initial=await (await call('GET')).json();assert.equal(initial.total.A,9);assert.equal(initial.historico[0].eventos,undefined);
 const original=await (await call('GET',undefined,true,'original&digest='+r.sha256)).json();assert.equal(original.bytes_base64,bytes.toString('base64'));
 assert.equal((await call('POST',Buffer.concat([bytes,Buffer.from('\n')]))).status,201);
 const conflict=await (await call('GET')).json();assert.equal(conflict.inventario.variantes,2);assert.equal(conflict.total.N,0);
});
