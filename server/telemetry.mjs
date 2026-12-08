import {createHash} from 'node:crypto';
import {isDeepStrictEqual} from 'node:util';
import {database} from './database.mjs';
import {syntheticRun, scoreRule} from './synthetic-run.mjs';

const uuid4 = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/;
const hash = bytes => createHash('sha256').update(bytes).digest('hex');

function store() {
  const db = database();
  db.exec(`CREATE TABLE IF NOT EXISTS demo_runs (
    id TEXT PRIMARY KEY, digest TEXT NOT NULL, original BLOB NOT NULL,
    points INTEGER NOT NULL, rule TEXT NOT NULL, disputed INTEGER NOT NULL DEFAULT 0
  );
  CREATE TABLE IF NOT EXISTS demo_conflicts (
    run_id TEXT NOT NULL, digest TEXT NOT NULL, original BLOB NOT NULL,
    PRIMARY KEY(run_id,digest)
  );`);
  return db;
}

export function receiveDemo(raw) {
  let run;
  try { run = JSON.parse(raw.toString('utf8')); } catch { return {status:400, estado:'JSON_INVALIDO'}; }
  if (!run || typeof run.partida_id !== 'string' || !uuid4.test(run.partida_id) ||
      !Number.isInteger(run.semente) || run.semente < 0 || run.semente > 255 ||
      !isDeepStrictEqual(run, syntheticRun(run.partida_id, run.semente))) {
    return {status:422, estado:'FORA_DO_PERFIL_SINTETICO'};
  }
  // O perfil só contém textos ASCII sem espaços. Evita guardar campos ocultos por chaves JSON duplicadas.
  if (raw.toString('utf8').replace(/[\x20\t\r\n]/g, '') !== JSON.stringify(run)) {
    return {status:422, estado:'SERIALIZACAO_INVALIDA'};
  }
  const digest = hash(raw);
  const db = store();
  db.exec('BEGIN IMMEDIATE');
  try {
    const row = db.prepare('SELECT digest,disputed FROM demo_runs WHERE id=?').get(run.partida_id);
    let status, estado;
    if (!row) {
      db.prepare('INSERT INTO demo_runs(id,digest,original,points,rule) VALUES(?,?,?,?,?)')
        .run(run.partida_id,digest,raw,run.resultado_comercial.pontos,scoreRule);
      status = 201; estado = 'REGISTRADA';
    } else if (row.digest === digest && !row.disputed) {
      status = 200; estado = 'CONFIRMADA';
    } else {
      if (row.digest !== digest) {
        db.prepare('INSERT OR IGNORE INTO demo_conflicts VALUES(?,?,?)').run(run.partida_id,digest,raw);
        db.prepare('UPDATE demo_runs SET disputed=1 WHERE id=?').run(run.partida_id);
      }
      status = 409; estado = 'CONFLITO';
    }
    db.exec('COMMIT');
    return {status, estado, partida_id:run.partida_id, sha256:digest};
  } catch (error) { db.exec('ROLLBACK'); throw error; }
}

export function demoSummary() {
  const values = store().prepare('SELECT COUNT(*) AS partidas, MAX(points) AS maior_pontuacao FROM demo_runs WHERE disputed=0 AND rule=?').get(scoreRule);
  const sessoes = store().prepare('SELECT id AS partida_id, points AS pontos FROM demo_runs WHERE disputed=0 AND rule=? ORDER BY id').all(scoreRule);
  return {...values, sessoes, origem:'SINTETICA', regra:scoreRule};
}
