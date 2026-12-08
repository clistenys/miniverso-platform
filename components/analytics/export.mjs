export const conjuntos=['Resumo','Partidas','Resíduos','Eventos','Categorias','Modelos','Matriz','Estatísticas','Qualidade'];
const cats=['papel','plastico','metal','vidro','organico'];
const cell=value=>value==null?'':typeof value==='object'?JSON.stringify(value):value;
export function conjuntosBase(a,f){
  const {matriz,...totais}=a.total;
  const criterios={versao:a.versao,filtros:JSON.stringify(f),coorte:JSON.stringify(a.coorte),inclusao:'Agregados: UUID elegível, sem conflito, N>0 na coorte. Histórico: todos os registros filtrados.'};
  return {Resumo:[{...criterios,...a.inventario,...totais,partidas_na_coorte:a.principal.length}],
    Partidas:a.historico.map(r=>({...r,escopo_agregado:a.principal.includes(r.sha256),qualidade:r.qualidade.join(', ')})),
    Resíduos:[],Eventos:[],Categorias:a.categorias,Modelos:a.modelos,
    Matriz:cats.map((categoria,i)=>({categoria,...Object.fromEntries(cats.map((c,j)=>[c,matriz[i][j]]))})),
    Estatísticas:Object.entries({...a.estatisticas,...a.intervalos}).map(([indicador,s])=>({indicador,...s})),
    Qualidade:a.historico.map(r=>({uuid:r.uuid,sha256:r.sha256,conflito:r.conflito,integridade:r.estado,cobertura:r.cobertura,qualidade:r.qualidade,tecnica:r.elegivel,cientifica:false}))};
}
function colunas(rows){return [...new Set(rows.flatMap(Object.keys))]}
export function csv(rows,metadata={}){
  const data=rows.map(r=>({...metadata,...r}));
  const keys=data.length?colunas(data):Object.keys(metadata);
  function campo(value){
    let v=cell(value);if(typeof v==='string'&&/^(?:[\t\r\n]|\s*[=+@-])/.test(v))v="'"+v;
    return '"'+String(v).replaceAll('"','""')+'"';
  }
  return '\uFEFF'+[keys.map(campo).join(';'),...data.map(r=>keys.map(k=>campo(r[k])).join(';'))].join('\r\n')+'\r\n';
}
export async function xlsx(tables,selecao){
  const {default:ExcelJS}=await import('exceljs');
  const book=new ExcelJS.Workbook();book.creator='Miniverso';
  for(const nome of selecao){
    const sheet=book.addWorksheet(nome),rows=tables[nome],keys=colunas(rows);
    sheet.columns=keys.map(k=>({header:k,key:k,width:['uuid','sha256','config','coorte','criterios'].includes(k)?42:20}));
    for(const r of rows){
      const row=sheet.addRow(keys.map(k=>r[k]==null?null:cell(r[k])));
      keys.forEach((k,i)=>{
        if(['taxa','efetividade','descarte'].includes(k)||(nome==='Estatísticas'&&['taxa','efetividade'].includes(r.indicador)&&!['n','indicador'].includes(k)))row.getCell(i+1).numFmt='0.0%';
      });
    }
    sheet.getRow(1).font={bold:true,color:{argb:'FFFFFFFF'}};
    sheet.getRow(1).eachCell(c=>{c.fill={type:'pattern',pattern:'solid',fgColor:{argb:'FF14295D'}}});
    sheet.views=[{state:'frozen',ySplit:1}];
  }
  return book.xlsx.writeBuffer();
}
export function salvar(nome,conteudo,tipo){
  const url=URL.createObjectURL(new Blob([conteudo],{type:tipo})),link=document.createElement('a');
  link.href=url;link.download=nome;link.click();setTimeout(()=>URL.revokeObjectURL(url),30000);
}
export async function importarArquivo(file,enviar){
  const bytes=new Uint8Array(await file.arrayBuffer()),decoder=new TextDecoder('utf-8',{fatal:true});
  let count=0;
  if(!file.name.toLowerCase().endsWith('.ndjson')){
    await enviar(bytes,false);return 1;
  }
  for(const linha of decoder.decode(bytes).split(/\r?\n/).filter(x=>x.trim())){
    const r=JSON.parse(linha);
    if(typeof r.bytes_base64!=='string')throw Error('Linha sem bytes originais.');
    const raw=Uint8Array.from(atob(r.bytes_base64),c=>c.charCodeAt(0));
    const digest=Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256',raw)),v=>v.toString(16).padStart(2,'0')).join('');
    if(digest!==r.sha256||JSON.parse(decoder.decode(raw)).partida_id!==r.partida_id)throw Error('UUID ou SHA-256 divergente na linha '+(count+1));
    await enviar(raw,r.conflito===true);count++;
  }
  return count;
}
