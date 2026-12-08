import {readFile,readdir} from 'node:fs/promises';
import {execFileSync} from 'node:child_process';
import {join} from 'node:path';
import {tmpdir} from 'node:os';
const endpoint='https://app.base44.com/api/apps/6b178264ef00889de7902ceb';
const token=process.env.BASE44_DEPLOY_TOKEN;
if (!token) throw Error('Credencial de deploy ausente.');
async function publish(path,method,data) {
  const form=data instanceof FormData;
  const response=await fetch(endpoint+path,{method,headers:{
    Authorization:'Bearer '+token,...(form?{}:{'Content-Type':'application/json'})
  },body:form?data:JSON.stringify(data),redirect:'error',signal:AbortSignal.timeout(180000)});
  if (!response.ok) throw Error(method+' '+path+' retornou HTTP '+response.status+' '+(await response.text()).slice(0,300));
  console.log(method,path,response.status);
}
const schemas={};
for(const file of await readdir('base44/entities')) {
  if(!file.endsWith('.jsonc')) continue;
  const schema=JSON.parse(await readFile(join('base44/entities',file),'utf8'));
  schemas[schema.name]=schema;
}
await publish('/entity-schemas','PUT',{entityNameToSchema:schemas});
for(const dir of await readdir('base44/functions',{withFileTypes:true})) {
  if(!dir.isDirectory()) continue;
  const root=join('base44/functions',dir.name);
  const files=[];
  for(const path of await readdir(root,{recursive:true})) {
    if(/\.[jt]s$/.test(path)) files.push({path:path.replaceAll('\\','/'),content:await readFile(join(root,path),'utf8')});
  }
  await publish('/backend-functions/'+encodeURIComponent(dir.name),'PUT',{entry:'entry.ts',files,automations:[]});
}
const archive=join(tmpdir(),'miniverso-dist.tar.gz');
execFileSync('tar',['-czf',archive,'-C','dist','.']);
const form=new FormData();
form.append('file',new Blob([await readFile(archive)],{type:'application/gzip'}),'dist.tar.gz');
await publish('/deploy-dist','POST',form);
