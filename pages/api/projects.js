import {sameOrigin,signedIn} from '../../server/auth.mjs';
import {InvalidProject,listProjects,saveProject} from '../../server/portfolio.mjs';
export const config={api:{bodyParser:{sizeLimit:'5mb'}}};
export default function handler(req,res) {
  res.setHeader('Cache-Control','no-store');
  if(req.method==='GET') return res.json(listProjects());
  if(!['POST','PUT'].includes(req.method)) return res.setHeader('Allow','GET, POST, PUT').status(405).end();
  if(!signedIn(req)) return res.status(401).json({error:'Entre novamente para salvar.'});
  if(!sameOrigin(req)) return res.status(403).end();
  try {return res.status(req.method==='POST'?201:200).json(saveProject(req.body||{},req.method==='PUT'))}
  catch(error){if(error instanceof InvalidProject)return res.status(400).json({error:error.message});throw error}
}
