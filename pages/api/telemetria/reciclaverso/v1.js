import {createHash, timingSafeEqual} from 'node:crypto';
import {receiveDemo, demoSummary} from '../../../../server/telemetry.mjs';

import {signedIn} from '../../../../server/auth.mjs';
import {telemetrySpec} from '../../../../base44/functions/syntheticTelemetry/openapi.js';

export const config = {api:{bodyParser:false}};
const digest = value => createHash('sha256').update(value).digest();

export default async function handler(req, res) {
  res.setHeader('Cache-Control', 'no-store');
  if (req.method === 'GET') {
    if (!signedIn(req)) return res.status(401).json({estado:'NAO_AUTORIZADO'});
    return res.json(req.query?.view === 'openapi' ? telemetrySpec('/api/telemetria/reciclaverso/v1', false) : demoSummary());
  }
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'GET, POST');
    return res.status(405).end();
  }
  const key = process.env.MINIVERSO_TELEMETRY_TOKEN;
  if (!key) return res.status(503).json({estado:'INGESTAO_DESABILITADA'});
  if (!timingSafeEqual(digest(req.headers.authorization || ''), digest('Bearer ' + key))) {
    return res.status(401).json({estado:'NAO_AUTORIZADO'});
  }
  if (req.headers['content-type']?.split(';')[0].trim() !== 'application/json') {
    return res.status(415).json({estado:'FORMATO_INVALIDO'});
  }
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 32768) return res.status(413).json({estado:'LOTE_MUITO_GRANDE'});
    chunks.push(chunk);
  }
  const {status, ...reply} = receiveDemo(Buffer.concat(chunks));
  return res.status(status).json(reply);
}
