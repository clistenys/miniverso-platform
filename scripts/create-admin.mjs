import {randomBytes,scryptSync} from 'node:crypto';
import {writeFileSync} from 'node:fs';
import path from 'node:path';
import {database,dataDir} from '../server/database.mjs';

const db=database();
if(db.prepare('SELECT id FROM admin').get()) throw Error('A conta administrativa já existe.');
const username='admin',password=randomBytes(24).toString('base64url'),salt=randomBytes(16).toString('hex');
const credentialFile=path.join(dataDir,'acesso-admin.txt');
db.exec('BEGIN IMMEDIATE');
try {
  db.prepare('INSERT INTO admin VALUES(1,?,?,?)').run(username,salt,scryptSync(password,salt,64).toString('hex'));
  writeFileSync(credentialFile,'Usuário: '+username+'\nSenha: '+password+'\n',{flag:'wx',mode:0o600});
  db.exec('COMMIT');
}catch(error){db.exec('ROLLBACK');throw error}
console.log('Acesso inicial salvo em '+credentialFile);
