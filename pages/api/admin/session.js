import {login,logout,sameOrigin} from '../../../server/auth.mjs';
export default function handler(req,res){
  res.setHeader('Cache-Control','no-store');
  if(!['POST','DELETE'].includes(req.method)) return res.setHeader('Allow','POST, DELETE').status(405).end();
  if(!sameOrigin(req)) return res.status(403).end();
  return req.method==='POST'?login(req,res):logout(req,res);
}
