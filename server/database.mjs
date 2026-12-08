import {DatabaseSync} from 'node:sqlite';
import {mkdirSync} from 'node:fs';
import path from 'node:path';

export const dataDir = process.env.MINIVERSO_DATA_DIR || path.resolve('.miniverso');
let connection;

export function database() {
  if (connection) return connection;
  mkdirSync(dataDir, {recursive:true, mode:0o700});
  const db = new DatabaseSync(path.join(dataDir,'portfolio.sqlite'));
  try {
    db.exec(`PRAGMA busy_timeout=5000;
      PRAGMA journal_mode=WAL;
      PRAGMA synchronous=FULL;
      BEGIN IMMEDIATE;
      CREATE TABLE IF NOT EXISTS projects (
        id INTEGER PRIMARY KEY, slug TEXT NOT NULL UNIQUE, title TEXT NOT NULL,
        category TEXT NOT NULL, summary TEXT NOT NULL, heading TEXT NOT NULL,
        description TEXT NOT NULL, alt TEXT NOT NULL, image_path TEXT,
        cover BLOB, mime TEXT
      );
      CREATE TABLE IF NOT EXISTS admin (
        id INTEGER PRIMARY KEY CHECK(id=1), username TEXT NOT NULL, salt TEXT NOT NULL, hash TEXT NOT NULL
      );
      CREATE TABLE IF NOT EXISTS reciclaverso_sessoes (
        uuid TEXT NOT NULL, digest TEXT NOT NULL, original BLOB NOT NULL, origem TEXT NOT NULL,
        integridade TEXT NOT NULL, pontos INTEGER NOT NULL, PRIMARY KEY(uuid,digest)
      );
      CREATE TABLE IF NOT EXISTS sessions (digest TEXT PRIMARY KEY, expires INTEGER NOT NULL);
      CREATE TABLE IF NOT EXISTS attempts (address TEXT PRIMARY KEY, count INTEGER NOT NULL, until INTEGER NOT NULL);
    `);
    if (db.prepare('PRAGMA user_version').get().user_version === 0) {
      db.prepare(`INSERT INTO projects(slug,title,category,summary,heading,description,alt,image_path)
        VALUES(?,?,?,?,?,?,?,?)`).run('reciclaverso','Reciclaverso','Realidade virtual',
        'Separação de resíduos em uma esteira virtual.','Uma experiência de reciclagem em realidade virtual',
        'No Reciclaverso, o participante identifica materiais e escolhe o coletor de cada resíduo. A esteira, o cronômetro e a pontuação transformam a separação em um exercício prático de educação socioambiental.',
        'Esteira e coletores para separação de resíduos no Reciclaverso','/assets/miniverso/reciclaverso.webp');
      db.exec('PRAGMA user_version=1');
    }
    db.exec('COMMIT');
    connection = db;
    return db;
  } catch (error) {
    db.close();
    throw error;
  }
}
