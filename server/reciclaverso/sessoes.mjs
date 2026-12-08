import {projetar} from './analytics.mjs';
import {database} from '../database.mjs';
import {conferir} from './validar.mjs';
import {sha} from './wire.mjs';

export function registrar(bytes) {
  const {selo,indicadores}=conferir(bytes);
  const uuid=selo.partida_id, digest=sha(bytes);
  const db=database();
  db.exec('BEGIN IMMEDIATE');
  try {
    const inserted=db.prepare(`INSERT OR IGNORE INTO reciclaverso_sessoes
      (uuid,digest,original,origem,integridade,pontos) VALUES(?,?,?,?,?,?)`)
      .run(uuid,digest,bytes,selo.proveniencia,selo.integridade,indicadores.comercial.placar).changes;
    const conflito=db.prepare('SELECT count(*) AS n FROM reciclaverso_sessoes WHERE uuid=?').get(uuid).n>1;
    db.exec('COMMIT');
    const status=inserted ? (conflito ? 409 : 201) : 200;
    const estado={200:'Confirmada',201:'Persistida',409:'Conflito'}[status];
    return {status,ack:{partida_id:uuid,sha256:digest,estado,conflito}};
  } catch(error) {
    db.exec('ROLLBACK');
    throw error;
  }
}

export function resumo() {
  const sessoes=database().prepare(`SELECT uuid AS partida_id, origem, integridade, pontos,
    count(*) OVER(PARTITION BY uuid) AS variantes, digest AS sha256 FROM reciclaverso_sessoes ORDER BY rowid DESC`).all();
  return {sessoes};
}

export function projecoes(){
  const rows=database().prepare('SELECT digest,original FROM reciclaverso_sessoes').iterate();
  return Array.from(rows,r=>projetar({sha256:r.digest,...conferir(Buffer.from(r.original))}));
}

export function* exportar(digest) {
  const linhas=database().prepare(`SELECT *, count(*) OVER(PARTITION BY uuid) AS variantes
    FROM reciclaverso_sessoes WHERE (? IS NULL OR uuid=(SELECT uuid FROM reciclaverso_sessoes WHERE digest=?)) ORDER BY uuid,digest`).iterate(digest??null,digest??null);
  for (const linha of linhas) {
    if(digest && digest!==linha.digest)continue;
    const bytes=Buffer.from(linha.original);
    const {selo,indicadores}=conferir(bytes);
    yield {partida_id:linha.uuid,sha256:linha.digest,bytes_base64:bytes.toString('base64'),selo,indicadores,
      conflito:linha.variantes>1,elegivel_tecnicamente:linha.variantes===1 && indicadores.elegivel,
      elegivel_cientificamente:false};
  }
}
