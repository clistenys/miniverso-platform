import {mkdir,copyFile} from 'node:fs/promises';
const target='public/vendor/swagger-ui';
await mkdir(target,{recursive:true});
for (const name of ['swagger-ui-bundle.js','swagger-ui.css','swagger-ui-bundle.js.LICENSE.txt','LICENSE','NOTICE']) {
  await copyFile('node_modules/swagger-ui-dist/'+name,target+'/'+name);
}
