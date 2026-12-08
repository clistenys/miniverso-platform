import {database} from '../../../server/database.mjs';
export default function handler(req,res) {
  if(!['GET','HEAD'].includes(req.method))return res.setHeader('Allow','GET, HEAD').status(405).end();
  const row=database().prepare('SELECT mime,cover FROM projects WHERE id=? AND cover IS NOT NULL').get(String(req.query.id));
  if(!row)return res.status(404).end();
  res.setHeader('Content-Type',row.mime);
  res.setHeader('Cache-Control','no-cache');
  res.setHeader('X-Content-Type-Options','nosniff');
  return res.end(req.method==='HEAD'?undefined:Buffer.from(row.cover));
}
