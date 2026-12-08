import {build} from 'esbuild';
import Ajv from 'ajv/dist/2020.js';
import standalone from 'ajv/dist/standalone/index.js';
import {readFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import schema from '../server/reciclaverso/selo.schema.json' with {type:'json'};

// Workers receive static validation code; schema compilation stays in CI.
const ajv=new Ajv({strictRequired:false,allowUnionTypes:true,code:{source:true}});
const validator=standalone(ajv,ajv.compile(schema));
await build({entryPoints:['server/reciclaverso/cloud-analytics.mjs'],outfile:'base44/functions/reciclaversoAnalytics/runtime.js',
  platform:'browser',format:'esm',bundle:true,minify:true,target:'es2022',plugins:[{
    name:'schema-precompilado',setup(b){
      b.onLoad({filter:/[\\/]validar\.mjs$/},async({path})=>{
        const src=await readFile(path,'utf8');
        return {contents:src.replace("import Ajv from 'ajv/dist/2020.js';","import shape from 'schema:precompiled';")
          .replace(/^import schema .*$/m,'').replace(/^const shape=new Ajv.*$/m,''),resolveDir:resolve('server/reciclaverso')};
      });
      b.onResolve({filter:/^schema:precompiled$/},()=>({path:'validator',namespace:'schema'}));
      b.onLoad({filter:/.*/,namespace:'schema'},()=>({contents:validator,resolveDir:process.cwd()}));
    }
  }]});
