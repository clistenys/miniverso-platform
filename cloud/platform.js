import {createClient,getAccessToken} from '@base44/sdk';

export const appId = '6b178264ef00889de7902ceb';
const endpoint = import.meta.env.DEV ? 'https://base44.app' : window.location.origin;
export const summaryUrl = endpoint + '/api/apps/' + appId + '/functions/syntheticTelemetry';
export const client = createClient({appId,serverUrl:endpoint,appBaseUrl:import.meta.env.DEV ? 'https://miniverso-e7902ceb.base44.app' : window.location.origin});

function projectView(record) {
  const {id,slug,title,category,summary,heading,description,alt,image} = record;
  return {id,slug,title,category,summary,heading,description,alt,image,url:slug==='reciclaverso'?'/reciclaverso':'/projeto-'+slug};
}

export async function listProjects() {
  const rows = [];
  for (let skip=0;;skip+=100) {
    const page = await client.entities.Project.list('created_date',100,skip);
    rows.push(...page.map(projectView));
    if (page.length < 100) return rows;
  }
}

export async function adminSession() {
  let user;
  try { user = await client.auth.me(); } catch (error) { if (error.status !== 401 && error.status !== 403) throw error; }
  return {authenticated:user?.role === 'admin',cloud:{
    denied:Boolean(user && user.role !== 'admin'),
    login:()=>client.auth.loginWithProvider('google',window.location.origin+'/admin'),
    async loginWithPassword(email,password) {
      await client.auth.loginViaEmailPassword(email,password);
      window.location.replace('/admin');
    },
    logout:()=>client.auth.logout(window.location.origin+'/admin'),
    telemetryUrl:summaryUrl,
    analyticsUrl:endpoint+'/api/apps/'+appId+'/functions/reciclaversoAnalytics',
    telemetryHeaders:()=>({Authorization:"Bearer "+(getAccessToken() || "")}),
    saveProject
  }};
}

async function saveProject(previous, values) {
  const {cover,...data} = values;
  if (cover) {
    const bytes = Uint8Array.from(atob(cover),c=>c.charCodeAt(0));
    const mime = bytes[0]===0xff && bytes[1]===0xd8 ? 'image/jpeg'
      : bytes[0]===137 && bytes[1]===80 ? 'image/png'
      : String.fromCharCode(...bytes.slice(8,12))==='WEBP' ? 'image/webp' : null;
    if (!mime || bytes.length>3*1024*1024) throw Error('Escolha uma imagem JPG, PNG ou WebP de até 3 MB.');
    const file = new File([bytes],'capa.'+mime.split('/')[1],{type:mime});
    const result = await client.integrations.Core.UploadPublicFile({file});
    data.image = result.file_url;
  }
  if (previous) return projectView(await client.entities.Project.update(previous.id,data));
  const name = data.title.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'') || 'projeto';
  data.slug = name+'-'+crypto.randomUUID();
  return projectView(await client.entities.Project.create(data));
}
