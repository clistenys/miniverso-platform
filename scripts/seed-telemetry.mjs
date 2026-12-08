import {receiveDemo} from '../server/telemetry.mjs';
import {syntheticRun} from '../server/synthetic-run.mjs';

for (const seed of [0, 8, 22, 55, 67]) {
  const id = 'd3a00000-0000-4000-8000-' + String(seed).padStart(12,'0');
  const {estado,status} = receiveDemo(Buffer.from(JSON.stringify(syntheticRun(id,seed))));
  console.log(id, estado);
  if (status >= 400) process.exitCode = 1;
}
