import {analisar,detalhe} from '../../../../server/reciclaverso/analytics.mjs';
import {signedIn} from '../../../../server/auth.mjs';
import {registrar,resumo,exportar,projecoes} from '../../../../server/reciclaverso/sessoes.mjs';
import {limite} from '../../../../server/reciclaverso/validar.mjs';
import spec from '../../../../docs/reciclaverso-mvp/openapi.json' with {type:'json'};

export const config={api:{bodyParser:false,responseLimit:false}};

export default async function handler(req,res) {
  res.setHeader('Cache-Control','private, no-store');
  const loopback=['127.0.0.1','::1','::ffff:127.0.0.1'].includes(req.socket.remoteAddress);
  const local=loopback && /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/i.test(req.headers.host || '');
  if (!req.socket.encrypted && !local) return res.status(403).json({erro:'HTTPS_NECESSARIO'});
  try {
    if (req.method==='GET') {
      if (!signedIn(req)) return res.status(401).json({erro:'SESSAO_ADMIN_NECESSARIA'});
      if (req.query.view==='analytics')return res.json(analisar(projecoes(),req.query));
      if (['detalhe','original'].includes(req.query.view)){
        if(!/^[0-9a-f]{64}$/.test(req.query.digest??''))return res.status(400).json({erro:'DIGEST'});
        for(const r of exportar(req.query.digest))return res.json(req.query.view==='original'?r:detalhe(r,req.query));
        return res.status(404).json({erro:'SESSAO_AUSENTE'});
      }
      if (req.query.view==='openapi') return res.json(spec);
      if (req.query.view==='exportar') {
        res.setHeader('Content-Type','application/x-ndjson; charset=utf-8');
        res.setHeader('Content-Disposition','attachment; filename="reciclaverso.ndjson"');
        for (const registro of exportar()) res.write(JSON.stringify(registro)+'\n');
        return res.end();
      }
      return res.json(resumo());
    }
    if (req.method!=='POST') {
      res.setHeader('Allow','POST, GET');
      return res.status(405).end();
    }
    if (!/^application\/json(?:\s*;\s*charset=utf-8)?$/i.test(req.headers['content-type']||'') || req.headers['content-encoding'])
      return res.status(415).json({erro:'MIDIA'});
    if (Number(req.headers['content-length'])>limite) return res.status(413).json({erro:'LIMITE'});
    const chunks=[];
    let size=0;
    for await (const chunk of req) {
      size+=chunk.length;
      if (size>limite) return res.status(413).json({erro:'LIMITE'});
      chunks.push(chunk);
    }
    const {status,ack}=registrar(Buffer.concat(chunks,size));
    return res.status(status).json(ack);
  } catch(error) {
    if (res.headersSent) return res.destroy();
    return res.status(error.status || 503).json({erro:error.status?error.message:'TEMPORARIO'});
  }
}
