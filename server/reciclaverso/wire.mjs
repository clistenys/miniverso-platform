import {sha256} from '@noble/hashes/sha2.js';
import {bytesToHex} from '@noble/hashes/utils.js';
const encoder=new TextEncoder();
export const sha=bytes=>bytesToHex(sha256(typeof bytes==='string'?encoder.encode(bytes):bytes));
export function exigir(ok,codigo,status=422){
  if(!ok)throw Object.assign(new Error(codigo),{status});
}
const decoder=new TextDecoder('utf-8',{fatal:true,ignoreBOM:true});
const number=/-?(?:0|[1-9]\d*)(?:\.\d+)?(?:[eE][+-]?\d+)?/y;
const string=/"(?:[^"\\\u0000-\u001f]|\\(?:["\\/bfnrt]|u[0-9a-fA-F]{4}))*"/y;
const ws=/[\x20\t\r\n]*/y;

// The cursor is a UTF-16 offset. Convert both ends of the root member to byte offsets.
export function ler(bytes,exigirParametros=true){
  let text;
  try{text=decoder.decode(bytes)}catch{exigir(false,'UTF8',400)}
  let i=0,range;
  const syntax=ok=>exigir(ok,'JSON_INVALIDO',400);
  function skip(canonical){
    ws.lastIndex=i;const m=ws.exec(text)[0];
    exigir(!canonical||!m,'CONFIG_ESPACO');i+=m.length;
  }
  function token(re){re.lastIndex=i;const m=re.exec(text);syntax(m);i+=m[0].length;return m[0]}
  function quoted(canonical){
    const raw=token(string),s=JSON.parse(raw);
    if(canonical){
      const expected=JSON.stringify(s).replace(/[\u0085\u2028\u2029]/g,c=>'\\u'+c.charCodeAt(0).toString(16).padStart(4,'0'));
      exigir(raw===expected && s.isWellFormed(),'CONFIG_STRING');
    }
    return s;
  }
  function value(depth,canonical){
    exigir(depth<32,'PROFUNDIDADE');
    if(text[i]==='{'){
      i++;skip(canonical);const obj=Object.create(null);let previous;
      if(text[i]==='}'){i++;return obj}
      while(true){
        const k=quoted(canonical);exigir(!Object.hasOwn(obj,k),'CHAVE_DUPLICADA');
        exigir(!canonical||previous===undefined||previous<k,'CONFIG_ORDEM');previous=k;
        skip(canonical);syntax(text[i++]===':');skip(canonical);
        const config=depth===0&&k==='parametros',start=i;
        obj[k]=value(depth+1,canonical||config);
        if(config)range=[start,i];
        skip(canonical);const sep=text[i++];if(sep==='}')return obj;syntax(sep===',');skip(canonical);
      }
    }
    if(text[i]==='['){
      i++;skip(canonical);const ary=[];if(text[i]===']'){i++;return ary}
      while(true){ary.push(value(depth+1,canonical));skip(canonical);const sep=text[i++];if(sep===']')return ary;syntax(sep===',');skip(canonical)}
    }
    if(text[i]==='"')return quoted(canonical);
    for(const [literal,v] of [['true',true],['false',false],['null',null]]){
      if(text.startsWith(literal,i)){i+=literal.length;return v}
    }
    const raw=token(number),n=Number(raw);
    exigir(Number.isFinite(n)&&(!Number.isInteger(n)||Number.isSafeInteger(n)),'NUMERO');
    if(canonical)exigir(/^-?(?:0|[1-9]\d*)(?:\.(?:0|\d*[1-9]))?(?:E[+-]\d{2,3})?$/.test(raw),'CONFIG_NUMERO');
    if(!canonical && Number.isInteger(n) && /[.eE]/.test(raw)){
      const [m,e='0']=raw.replace('-','').toLowerCase().split('e');
      const [a,b='']=m.split('.');
      if(/[1-9]/.test(a+b))exigir(Number(e)-b.length+(a+b).match(/0*$/)[0].length>=0,'INTEIRO_ARREDONDADO');
    }
    return n;
  }
  skip(false);const selo=value(0,false);skip(false);syntax(i===text.length);
  if(!exigirParametros)return selo;
  exigir(range && selo.parametros && typeof selo.parametros==='object'&&!Array.isArray(selo.parametros),'PARAMETROS');
  const [a,b]=range.map(offset=>encoder.encode(text.slice(0,offset)).length);
  return {selo,configBytes:bytes.subarray(a,b)};
}
