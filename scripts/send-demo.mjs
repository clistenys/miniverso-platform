import {createHash,randomUUID} from 'node:crypto';
import {mkdirSync, readFileSync, writeFileSync, unlinkSync, readdirSync} from 'node:fs';
import path from 'node:path';
import {syntheticRun} from '../server/synthetic-run.mjs';

const directory = path.join(process.env.MINIVERSO_DATA_DIR || '.miniverso','demo-outbox');
mkdirSync(directory,{recursive:true});
const arg = process.argv[2];
if (arg !== '--retry') {
  if (!/^\d{1,3}$/.test(arg || '')) throw Error('Informe uma seed inteira de 0 a 255, ou --retry.');
  const id = randomUUID();
  const payload = JSON.stringify(syntheticRun(id,Number(arg)));
  writeFileSync(path.join(directory,id+'.json'),payload,{flag:'wx',mode:0o600,flush:true});
}
const token = process.env.MINIVERSO_TELEMETRY_TOKEN;
if (!token) throw Error('Configure MINIVERSO_TELEMETRY_TOKEN. O lote permanece na fila local.');
for (const file of readdirSync(directory).filter(name => name.endsWith('.json'))) {
  const target = path.join(directory,file);
  const bytes = readFileSync(target);
  const response = await fetch('http://127.0.0.1:4173/api/telemetria/reciclaverso/v1',{
    method:'POST',headers:{Authorization:'Bearer '+token,'Content-Type':'application/json'},body:bytes
  });
  const ack = await response.json();
  if (response.ok && ack.partida_id === path.basename(file,'.json') &&
      ack.sha256 === createHash('sha256').update(bytes).digest('hex')) {
    unlinkSync(target);
    console.log(ack.partida_id,ack.estado);
  } else {
    console.error(file,response.status,ack.estado);
    process.exitCode = 1;
  }
}
