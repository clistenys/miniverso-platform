// Perfil de bancada reproduzível, independente da versão Unity.
export const profile = 'reciclaverso-demo/1';
export const scoreRule = 'demo-pontos/1';
const categories = ['papel', 'plastico', 'metal', 'vidro', 'organico'];
const outcomes = ['A', 'E', 'F', 'P', 'R'];

export function syntheticRun(id, seed) {
  if (!Number.isInteger(seed) || seed < 0 || seed > 255) throw new RangeError('Seed fora do perfil.');
  const events = [];
  const add = (tipo, t_ms, fields = {}) => {
    const ordem = events.length + 1;
    events.push({evento_id: 'ev-' + ordem, ordem, tipo, t_ms, ...fields});
  };
  add('INICIO_PARTIDA', 0);
  let points = 0;
  const remaining = [];
  for (let i = 0; i < 5; i++) {
    const residuo_id = 'r-' + (i + 1);
    const index = (seed + i) % categories.length;
    const categoria = categories[index];
    const time = 1000 + i * 5000;
    add('APRESENTACAO', time, {residuo_id, modelo: 'demo-' + categoria, categoria, objeto_tipo: 'RESIDUO'});
    const estado = outcomes[(Math.floor(seed / (i + 1)) + i) % outcomes.length];
    if (estado === 'R') {
      remaining.push(residuo_id);
      continue;
    }
    if (estado !== 'P') {
      add('AGARRAMENTO', time + 300, {residuo_id});
      add('ARREMESSO', time + 700, {residuo_id});
    }
    const destino = estado === 'A' ? categoria : estado === 'E' ? categories[(index + 1) % categories.length] : null;
    add('DESFECHO', time + 1200, {residuo_id, estado, destino});
    if (estado === 'A') points += 100;
  }
  add('INICIO_JANELA_FINAL', 135000);
  for (const residuo_id of remaining) add('DESFECHO', 150000, {residuo_id, estado:'R', destino:null});
  add('ENCERRAMENTO_NORMAL', 150000);
  return {contrato:'1.0-demo', experiencia:'reciclaverso', origem:'SINTETICA', fase:'sintetica',
    perfil:profile, versao_app:'simulador/1', partida_id:id, semente:seed, eventos:events,
    resultado_comercial:{pontos:points, regra:scoreRule, fechamento:events.at(-1).evento_id}};
}
