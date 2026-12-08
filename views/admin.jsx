import {lazy,Suspense,useState} from 'react';
const ScoreDashboard=lazy(()=>import('../components/ScoreDashboard'));
import {BrandLogo} from '../components/Brand';

async function request(url,method,body={}) {
  const response=await fetch(url,{method,headers:{'Content-Type':'application/json'},body:JSON.stringify(body)});
  const result=await response.json().catch(()=>({}));
  if(!response.ok) throw new Error(result.error||'Não foi possível concluir. Tente novamente.');
  return result;
}
function encodeCover(file) {
  if(file.size>3*1024*1024) throw new Error('A capa deve ter até 3 MB.');
  return new Promise((resolve,reject)=>{
    const reader=new FileReader();
    reader.onload=()=>resolve(reader.result.split(',')[1]);
    reader.onerror=()=>reject(new Error('Não foi possível ler esta imagem.'));
    reader.readAsDataURL(file);
  });
}
function Login() {
  const [error,setError]=useState(''),[busy,setBusy]=useState(false);
  async function submit(event){
    event.preventDefault();setBusy(true);setError('');
    try{
      const values=Object.fromEntries(new FormData(event.currentTarget));
      await request('/api/admin/session','POST',values);
      window.location.replace('/admin');
    }catch(e){setError(e.message);setBusy(false)}
  }
  return <main className="admin-login"><form onSubmit={submit} className="admin-panel">
    <h1>Acesso administrativo</h1>
    <label>Usuário<input name="username" autoComplete="username" required /></label>
    <label>Senha<input name="password" type="password" autoComplete="current-password" required /></label>
    {error&&<p role="alert">{error}</p>}
    <button className="primary" disabled={busy}>{busy?'Entrando…':'Entrar'}</button>
  </form></main>;
}
function CloudLogin({cloud}) {
  const [error,setError]=useState(''),[busy,setBusy]=useState(false);
  async function submit(event) {
    event.preventDefault();
    const {email,password}=Object.fromEntries(new FormData(event.currentTarget));
    setBusy(true);setError('');
    try { await cloud.loginWithPassword(email,password); }
    catch { setError('Não foi possível entrar. Confira o e-mail e a senha da sua conta.');setBusy(false); }
  }
  return <main className="admin-login"><form className="admin-panel" onSubmit={submit}>
    <h1>Acesso administrativo</h1>
    {cloud.denied ? <><p role="alert">Esta conta não tem acesso administrativo.</p>
      <button type="button" onClick={cloud.logout}>Trocar de conta</button></> : <>
      <label>E-mail<input name="email" type="email" autoComplete="username" required /></label>
      <label>Senha<input name="password" type="password" autoComplete="current-password" required /></label>
      {error && <p role="alert">{error}</p>}
      <button className="primary" disabled={busy}>{busy?'Entrando…':'Entrar'}</button>
      <button type="button" onClick={cloud.login}>Entrar com Google</button>
    </>}
  </form></main>;
}
function Editor({project,onSaved,onCancel,saveProject}) {
  const [busy,setBusy]=useState(false),[error,setError]=useState('');
  async function submit(event){
    event.preventDefault();setBusy(true);setError('');
    try{
      const values=Object.fromEntries(new FormData(event.currentTarget));
      const file=values.cover;
      delete values.cover;
      if(file.size)values.cover=await encodeCover(file);
      if(project)values.slug=project.slug;
      onSaved(saveProject ? await saveProject(project,values) : await request('/api/projects',project?'PUT':'POST',values));
    }catch(e){setError(e.message);setBusy(false)}
  }
  return <form className="admin-panel editor" onSubmit={submit}>
    <h2>{project?'Editar projeto':'Novo projeto'}</h2>
    <div className="admin-pair">
      <label>Nome do projeto<input name="title" maxLength={100} defaultValue={project?.title} required autoFocus /></label>
      <label>Categoria<input name="category" maxLength={70} defaultValue={project?.category||'Realidade virtual'} required /></label>
    </div>
    <label>Resumo<textarea name="summary" maxLength={240} rows={2} defaultValue={project?.summary} required/></label>
    <label>Imagem de capa <small>{project?'Escolha um arquivo para trocar a capa. ':''}JPG, PNG ou WebP, até 3 MB.</small>
      <input name="cover" type="file" accept="image/png,image/jpeg,image/webp" required={!project}/></label>
    <label>Descrição da imagem<input name="alt" maxLength={200} defaultValue={project?.alt} required /></label>
    <label>Título da seção de detalhes (opcional)<input name="heading" maxLength={160} defaultValue={project?.heading}/></label>
    <label>Sobre o projeto<textarea name="description" rows={6} maxLength={12000} defaultValue={project?.description} required /></label>
    <p className="admin-note">Ao salvar, o projeto fica disponível no portfólio público.</p>
    {error&&<p role="alert">{error}</p>}
    <div className="admin-actions"><button className="primary" disabled={busy}>{busy?'Salvando…':project?'Salvar alterações':'Publicar projeto'}</button>
      <button type="button" onClick={onCancel} disabled={busy}>Cancelar</button></div>
  </form>;
}
export default function Admin({authenticated,initialProjects,cloud}) {
  const [projects,setProjects]=useState(initialProjects),[editor,setEditor]=useState(null),[notice,setNotice]=useState('');
  const [section,setSection]=useState('portfolio');
  function saved(project) {
    setProjects(items=>items.some(p=>p.id===project.id)?items.map(p=>p.id===project.id?project:p):[...items,project]);
    setEditor(null);setNotice('Projeto salvo no portfólio.');
  }
  async function signOut(){
    if(cloud) return cloud.logout();
    try{await request('/api/admin/session','DELETE');window.location.replace('/admin')}
    catch(e){setNotice(e.message)}
  }
  return <div className="admin-shell"><meta name="robots" content="noindex,nofollow"/>
    <header className="admin-header"><a href="/"><BrandLogo/></a><nav><a href="/projetos">Ver portfólio</a>{authenticated&&<>
      <button aria-pressed={section==='portfolio'} onClick={()=>setSection('portfolio')}>Projetos</button>
      <button aria-pressed={section==='telemetria'} onClick={()=>setSection('telemetria')}>Telemetria</button>
      <button onClick={signOut}>Sair</button></>}</nav></header>
    {authenticated && section==="telemetria"?<Suspense fallback={<p role="status">Carregando telemetria…</p>}><ScoreDashboard cloud={cloud}/></Suspense>:authenticated?<main className="admin-main"><div className="admin-title"><h1>Projetos do portfólio</h1>
      {!editor&&<button className="primary" onClick={()=>{setNotice('');setEditor({})}}>Novo projeto</button>}</div>
      {notice&&<p role="status">{notice}</p>}
      {editor?<Editor key={editor.id||'new'} project={editor.id?editor:null} saveProject={cloud?.saveProject} onSaved={saved} onCancel={()=>setEditor(null)}/>:
      <ul className="admin-list">{projects.map(p=><li key={p.id}><img src={p.image} alt=""/>
        <div><a href={p.url}>{p.title}</a><span>{p.category}</span></div>
        <button onClick={()=>{setNotice('');setEditor(p)}} aria-label={'Editar '+p.title}>Editar</button></li>)}</ul>}
    </main>:cloud?<CloudLogin cloud={cloud}/>:<Login/>}
  </div>;
}
Admin.presentation={title:'Administração · Miniverso',description:'Administração do portfólio Miniverso.',styles:['/assets/miniverso/marca.css','/styles/admin.css','/styles/analytics.css'],scripts:[]};
