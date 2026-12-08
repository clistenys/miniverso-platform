export const catalogo = {
  papel: ['jornal','caderno','caixa'],
  plastico: ['sacola','copo','garrafa-pet'],
  metal: ['latinha','chave','lata-de-comida'],
  vidro: ['garrafa','pote'],
  organico: ['maca','banana','peixe']
};
export function pcg32(seed) {
  if (typeof seed !== 'string' || seed.length > 20 || !/^(0|[1-9][0-9]*)$/.test(seed) || /\D/.test(seed) || BigInt(seed) >= 1n<<64n) throw Error('SEED_INVALIDA');
  let state=0n;
  function next() {
    const old=state;
    state=BigInt.asUintN(64,old*6364136223846793005n+109n);
    const x=Number(BigInt.asUintN(32,((old>>18n)^old)>>27n));
    const r=Number(old>>59n);
    return ((x>>>r)|(x<<((-r)&31)))>>>0;
  }
  next(); state=BigInt.asUintN(64,state+BigInt(seed)); next();
  return next;
}
export function planejar(seed,count) {
  const next=pcg32(seed);
  function shuffle(items) {
    const bag=[...items];
    for(let i=bag.length-1;i>0;i--){
      const n=i+1, threshold=2**32%n;
      let x; do { x=next(); } while(x<threshold);
      const j=x%n;
      [bag[i],bag[j]]=[bag[j],bag[i]];
    }
    return bag;
  }
  let categorias=[];
  const modelos=new Map(), plano=[];
  for(let i=0;i<count;i++){
    if(!categorias.length) categorias=shuffle(Object.keys(catalogo));
    const categoria=categorias.shift();
    if(!modelos.get(categoria)?.length) modelos.set(categoria,shuffle(catalogo[categoria]));
    plano.push(modelos.get(categoria).shift());
  }
  return plano;
}
