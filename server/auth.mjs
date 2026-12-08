import {createHash,randomBytes,scryptSync,timingSafeEqual} from 'node:crypto';
import {database} from './database.mjs';

const key='miniverso_admin', ttl=8*60*60;
const digest=value=>createHash('sha256').update(value).digest('hex');
function token(req){return req.cookies?.[key]||''}
export function signedIn(req) {
  return Boolean(database().prepare('SELECT 1 FROM sessions WHERE digest=? AND expires>?').get(digest(token(req)),Date.now()));
}
export function sameOrigin(req) {
  try{return new URL(req.headers.origin).host===req.headers.host && req.headers['content-type']?.startsWith('application/json')}catch{return false}
}
function cookie(req,value,age) {
  const local=/^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(req.headers.host||'');
  return key+'='+value+'; Path=/; HttpOnly; SameSite=Strict; Max-Age='+age+(local?'':'; Secure');
}
export function login(req,res) {
  const db=database(),address=req.socket.remoteAddress||'local',now=Date.now();
  db.prepare('DELETE FROM attempts WHERE until<=?').run(now);
  db.prepare('DELETE FROM sessions WHERE expires<=?').run(now);
  if((db.prepare('SELECT count FROM attempts WHERE address=?').get(address)?.count||0)>=10)
    return res.status(429).json({error:'Muitas tentativas. Tente novamente em 15 minutos.'});
  const account=db.prepare('SELECT * FROM admin WHERE id=1').get();
  const {username,password}=req.body||{};
  const valid=account && typeof password==='string' && password.length<=512 &&
    timingSafeEqual(scryptSync(password,account.salt,64),Buffer.from(account.hash,'hex')) && username===account.username;
  if(!valid){
    db.prepare('INSERT INTO attempts VALUES(?,1,?) ON CONFLICT(address) DO UPDATE SET count=count+1').run(address,now+900000);
    return res.status(401).json({error:'Usuário ou senha incorretos.'});
  }
  db.prepare('DELETE FROM attempts WHERE address=?').run(address);
  const value=randomBytes(32).toString('hex');
  db.prepare('INSERT INTO sessions VALUES(?,?)').run(digest(value),now+ttl*1000);
  res.setHeader('Set-Cookie',cookie(req,value,ttl));
  return res.status(200).json({ok:true});
}
export function logout(req,res){
  database().prepare('DELETE FROM sessions WHERE digest=?').run(digest(token(req)));
  res.setHeader('Set-Cookie',cookie(req,'',0));
  return res.status(200).json({ok:true});
}
