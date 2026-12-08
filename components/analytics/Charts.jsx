import {ResponsiveContainer,BarChart,Bar,LineChart,Line,ScatterChart,Scatter,XAxis,YAxis,CartesianGrid,Tooltip,Legend} from 'recharts';

export const cores=['#78c8fb','#b79efb','#f3ab77','#6c92dc','#96aaa9'];
export const nomes={A:'Acertos',E:'Erros',F:'Quedas',P:'Descartes',R:'Não finalizados',N:'Exposições',taxa:'Taxa de acertos',efetividade:'Efetividade',pontos:'Pontuação HUD',combo:'Maior combo',duracao_ms:'Duração efetiva (ms)',ate_agarre_ms:'Apresentação → primeiro agarre (ms)',apos_agarre_ms:'Primeiro agarre → desfecho (ms)',ate_desfecho_ms:'Apresentação → desfecho (ms)'};
export const nome=k=>nomes[k]||({papel:'Papel',plastico:'Plástico',metal:'Metal',vidro:'Vidro',organico:'Orgânico'})[k]||k;
export const num=(n,k)=>n==null?'—':['taxa','efetividade','descarte'].includes(k)?n.toLocaleString('pt-BR',{style:'percent',maximumFractionDigits:1}):typeof n==='number'?n.toLocaleString('pt-BR',{maximumFractionDigits:2}):String(n);
export function Grafico({titulo,data,x,series,tipo='bar',stack=false}){
  const Chart=tipo==='linha'?LineChart:tipo==='scatter'?ScatterChart:BarChart;
  return <article className="an-panel"><h3>{titulo}</h3>{data.length?<ResponsiveContainer width="100%" height={226} minWidth={0}><Chart data={data} margin={{top:12,bottom:2,left:0,right:18}}>
    <CartesianGrid stroke="#263347" vertical={false}/><XAxis type={tipo==='scatter'?'number':'category'} dataKey={x} name={nome(x)} tick={{fill:'#a9bbd2',fontSize:11}} tickLine={false}/>
    <YAxis width={38} type="number" dataKey={tipo==='scatter'?series[0]:undefined} name={tipo==='scatter'?nome(series[0]):undefined} tick={{fill:'#a9bbd2',fontSize:11}} tickLine={false}/>
    <Tooltip contentStyle={{background:'#101c30',border:'1px solid #445873',borderRadius:6,color:'white'}} cursor={{fill:'#5685b52b'}}/>
    {series.length>1&&<Legend wrapperStyle={{fontSize:12}}/>}
    {tipo==='scatter'?<Scatter data={data} name="Partidas" fill={cores[0]} isAnimationActive={false}/>:series.map((k,i)=>tipo==='linha'?<Line key={k} dataKey={k} name={nome(k)} stroke={cores[i]} strokeWidth={2} isAnimationActive={false}/>:<Bar key={k} dataKey={k} name={nome(k)} fill={cores[i]} stackId={stack?'total':undefined} maxBarSize={64} isAnimationActive={false}/>)}
  </Chart></ResponsiveContainer>:<p>Sem observações para este gráfico.</p>}</article>;
}
export function histograma(values){
  if(!values.length)return [];
  const min=Math.min(...values),max=Math.max(...values),width=Math.max(1,Math.ceil((max-min+1)/Math.min(12,Math.ceil(Math.sqrt(values.length)))));
  const bins=Array.from({length:Math.floor((max-min)/width)+1},(_,i)=>({faixa:width===1?String(min+i):[min+i*width,min+(i+1)*width-1].join('–'),Partidas:0}));
  for(const v of values)bins[Math.floor((v-min)/width)].Partidas++;return bins;
}
