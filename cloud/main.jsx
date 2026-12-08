import React, {useEffect} from 'react';
import {createRoot} from 'react-dom/client';
import Home from '../views/index';
import Projects from '../views/projetos';
import VR from '../views/realidade-virtual';
import AR from '../views/realidade-aumentada';
import Screens from '../views/telas-interativas';
import Rental from '../views/locacao-oculos-vr';
import Privacy from '../pages/politica-de-privacidade';
import Sudoku from '../pages/kyusudoku';
import SudokuPrivacy from '../pages/kyusudoku/privacy';
import Project from '../views/portfolio/[slug]';
import Admin from '../views/admin';
import {adminSession, listProjects, summaryUrl} from './platform';

const pages = {'/':Home,'/projetos':Projects,'/realidade-virtual':VR,'/realidade-aumentada':AR,'/telas-interativas':Screens,
  '/locacao-oculos-vr':Rental,'/politica-de-privacidade':Privacy,'/kyusudoku':Sudoku,'/kyusudoku/privacy':SudokuPrivacy,'/admin':Admin,'/login':Admin};
const catalogPages = [Home,Projects,VR,AR,Screens,Rental];
const root = createRoot(document.getElementById('root'));

function Screen({Page,props}) {
  useEffect(()=>{
    for(const spec of Page.presentation.scripts || []) {
      const [src,minWidth] = Array.isArray(spec)?spec:[spec,0];
      if (window.innerWidth<minWidth) continue;
      const script=document.createElement('script');
      script.async=false;
      script.src=src;
      document.body.appendChild(script);
    }
  },[Page]);
  return <Page {...props}/>;
}

async function start() {
  const path=location.pathname.replace(/\.html$/,'').replace(/\/index$/,'').replace(/\/$/,'') || '/';
  let Page = pages[path];
  const props={};
  if (/^\/projeto-(alvocertomidea|e-not|treinamento-forense)$/.test(path)) {
    location.replace('/projeto-reciclaverso'+location.search+location.hash); return;
  }
  const match=path.match(/^\/(?:projeto-|portfolio\/)([a-z0-9-]+)$/);
  if (match) {
    props.project=(await listProjects()).find(p=>p.slug===match[1]);
    if (props.project) {
      Page=Project;
      if(props.project.slug==='reciclaverso') {
        props.summaryUrl=summaryUrl;
        props.summary=await fetch(summaryUrl,{cache:'no-store'}).then(r=>r.ok?r.json():null).catch(()=>null);
      }
    }
  }
  if (!Page) {root.render(<main style={{color:'white'}}><h1>Página não encontrada</h1><a href="/">Voltar ao início</a></main>);return;}
  if(catalogPages.includes(Page)) props.projects=await listProjects();
  if(Page===Admin) {
    Object.assign(props,await adminSession());
    props.initialProjects=props.authenticated?await listProjects():[];
  }
  const settings=Page.presentation;
  document.title=props.project ? props.project.title+' · Miniverso' : settings.title;
  document.documentElement.lang=settings.game?'en':'pt-BR';
  if([VR,AR,Screens,Rental].includes(Page)) document.body.dataset.scrollPreset='service';
  if(settings.game) {
    document.body.dataset.page=Page===Sudoku?'home':'privacy';
    document.body.dataset.title=Page===Sudoku?'meta.title':'privacy.metaTitle';
  }
  for(const [rel,href] of [
    ['icon',settings.game?'/kyusudoku/assets/img/favicon-32.png':'/assets/miniverso/isotipo-branco-aba.png'],
    ['apple-touch-icon',settings.game?'/kyusudoku/assets/img/apple-touch-icon.png':'/favicon-180x180.png'],
    ...(settings.styles||[]).map(href=>['stylesheet',href])]) {
    const link=document.createElement('link');link.rel=rel;link.href=href;document.head.appendChild(link);
  }
  const description=document.createElement('meta');description.name='description';description.content=props.project?.summary||settings.description||'';document.head.appendChild(description);
  root.render(<Screen Page={Page} props={props}/>);
}
start().catch(()=>root.render(<main style={{color:'white'}}><h1>Não foi possível abrir esta página.</h1><button onClick={()=>location.reload()}>Tentar novamente</button></main>));
