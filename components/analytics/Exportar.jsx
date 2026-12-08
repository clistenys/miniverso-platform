import {useState} from 'react';
import {conjuntosBase,conjuntos,csv,xlsx,salvar,importarArquivo} from './export.mjs';
export default function Exportar({a,f,query,cloud,refresh}){
 const [format,form]=useState('xlsx'),[selection,select]=useState(conjuntos),[single,one]=useState('Partidas'),[msg,message]=useState(''),[busy,working]=useState(false);
 async function download(){
  working(true);message('Preparando exportação…');
  try{
   const tables=conjuntosBase(a,f),chosen=format==='csv'?[single]:[...new Set(['Resumo',...selection])];
   if(format==='ndjson'){
     const chunks=[];for(const r of a.historico){const original=await query('original',{digest:r.sha256});chunks.push(JSON.stringify({...original,analytics_exportacao:{versao:a.versao,filtros:f,coorte:a.coorte,criterio:'Selo completo da variante selecionada no histórico'}})+'\n')}
     salvar('reciclaverso.ndjson',new Blob(chunks),'application/x-ndjson');
   }else{
     if(chosen.includes('Eventos')||chosen.includes('Resíduos'))for(const r of a.historico){
       const d=await query('detalhe',{digest:r.sha256,...f}),id={uuid:r.uuid,sha256:r.sha256};
       if(chosen.includes('Eventos'))for(const e of d.eventos)tables.Eventos.push({...id,...e});
       if(chosen.includes('Resíduos'))for(const item of d.residuos)tables.Resíduos.push({...id,...item});
     }
     if(format==='xlsx')salvar('reciclaverso.xlsx',await xlsx(tables,chosen),'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet');
     else salvar('reciclaverso-'+single+'.csv',csv(tables[single],{versao:a.versao,filtros:JSON.stringify(f),coorte:JSON.stringify(a.coorte),criterio:tables.Resumo[0].inclusao}),'text/csv;charset=utf-8');
   }
   message('Arquivo preparado.');
  }catch{message('A exportação falhou. Tente novamente.')}finally{working(false)}
 }
 async function importar(e){
   const files=Array.from(e.target.files);e.target.value='';if(!files.length)return;
   working(true);let n=0;
   try{
     for(const file of files)await importarArquivo(file,async(bytes,conflito)=>{
       const res=await fetch(cloud.analyticsUrl+'?conflito='+(conflito?'1':'0'),{method:'POST',headers:{...cloud.telemetryHeaders(),'Content-Type':'application/json'},body:bytes});
       if(!res.ok)throw Error('HTTP '+res.status);n++;
     });
     message(n+' registro(s) confirmado(s).');refresh();
   }catch(err){message(n+' confirmado(s). Importação interrompida: '+err.message);if(n)refresh()}finally{working(false)}
 }
 return <><section className="an-panel"><h3>Exportar dados</h3><p>Os agregados usam a coorte indicada. As partidas, resíduos e eventos usam os filtros. O NDJSON preserva cada selo selecionado inteiro.</p>
 <div className="an-row"><label>Formato <select value={format} onChange={e=>form(e.target.value)}><option value="xlsx">Excel (.xlsx)</option><option value="csv">CSV</option><option value="ndjson">NDJSON original</option></select></label>
 {format==='csv'&&<label>Conjunto <select value={single} onChange={e=>one(e.target.value)}>{conjuntos.map(n=><option key={n}>{n}</option>)}</select></label>}</div>
 {format==='xlsx'&&<div className="an-checks">{conjuntos.map(n=><label key={n}><input type="checkbox" checked={selection.includes(n)} disabled={n==='Resumo'} onChange={e=>select(e.target.checked?[...selection,n]:selection.filter(k=>k!==n))}/>{n}</label>)}</div>}
 <button disabled={busy||!a.historico.length} onClick={download}>Baixar arquivo</button></section>
 {cloud&&<section className="an-panel"><h3>Importar registros locais</h3><p>Selecione selos originais ou a exportação NDJSON da plataforma.</p><input aria-label="Importar selos ou NDJSON" type="file" multiple accept=".json,.sealed,.ndjson" disabled={busy} onChange={importar}/></section>}
 <p role="status">{msg}</p></>;
}
