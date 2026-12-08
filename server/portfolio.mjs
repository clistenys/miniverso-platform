import {database} from './database.mjs';

const fields = "id,slug,title,category,summary,heading,description,alt,COALESCE(image_path,'/api/capas/' || id) AS image, CASE WHEN slug='reciclaverso' THEN '/reciclaverso' ELSE '/projeto-' || slug END AS url";
export function listProjects() {
  return database().prepare('SELECT '+fields+' FROM projects ORDER BY id').all();
}
export function findProject(slug) {
  return database().prepare('SELECT '+fields+' FROM projects WHERE slug=?').get(slug);
}
export async function portfolioPageProps() {
  return {props:{projects:listProjects()}};
}
export class InvalidProject extends Error {}

function field(body,key,max,required=true) {
  const value=typeof body[key]==='string'?body[key].trim():'';
  if ((required && !value) || value.length>max) throw new InvalidProject('Confira os campos obrigatórios e o tamanho do texto.');
  return value;
}
function readCover(encoded) {
  if(typeof encoded!=='string'||!encoded||encoded.length>4*1024*1024) throw new InvalidProject('Escolha uma capa JPG, PNG ou WebP de até 3 MB.');
  const bytes=Buffer.from(encoded,'base64');
  let mime;
  if(bytes.subarray(0,8).toString('hex')==='89504e470d0a1a0a') mime='image/png';
  if(bytes.subarray(0,3).toString('hex')==='ffd8ff') mime='image/jpeg';
  if(bytes.toString('ascii',0,4)==='RIFF' && bytes.toString('ascii',8,12)==='WEBP') mime='image/webp';
  if(!mime) throw new InvalidProject('A capa precisa ser uma imagem JPG, PNG ou WebP.');
  return {bytes,mime};
}
export function saveProject(body,editing) {
  const db=database();
  const title=field(body,'title',100),category=field(body,'category',70),summary=field(body,'summary',240),
    heading=field(body,'heading',160,false),description=field(body,'description',12000),alt=field(body,'alt',200);
  const cover=(!editing||body.cover)?readCover(body.cover):null;
  const values=[title,category,summary,heading,description,alt];
  db.exec('BEGIN IMMEDIATE');
  try {
    let slug;
    if(editing) {
      slug=field(body,'slug',110);
      if(!findProject(slug)) throw new InvalidProject('Projeto não encontrado.');
      db.prepare('UPDATE projects SET title=?,category=?,summary=?,heading=?,description=?,alt=? WHERE slug=?').run(...values,slug);
      if(cover) db.prepare('UPDATE projects SET cover=?,mime=?,image_path=NULL WHERE slug=?').run(cover.bytes,cover.mime,slug);
    } else {
      const base=title.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'')||'projeto';
      slug=base;
      const reserved=['alvocertomidea','treinamento-forense','e-not'];
      for(let i=2;reserved.includes(slug)||findProject(slug);i++) slug=base+'-'+i;
      db.prepare(`INSERT INTO projects(title,category,summary,heading,description,alt,slug,cover,mime)
        VALUES(?,?,?,?,?,?,?,?,?)`).run(...values,slug,cover.bytes,cover.mime);
    }
    const project=findProject(slug);
    db.exec('COMMIT');
    return project;
  } catch(error) {db.exec('ROLLBACK');throw error;}
}
