import {readFileSync} from 'node:fs';
import {analisar,projetar} from '../../server/reciclaverso/analytics.mjs';
import {conferir} from '../../server/reciclaverso/validar.mjs';
import {sha} from '../../server/reciclaverso/wire.mjs';
import {test,expect} from '@playwright/test';
const project={id:'demo',slug:'reciclaverso',title:'Reciclaverso',image:'/assets/miniverso/reciclaverso.webp',summary:'Projeto de teste'};
test.beforeEach(async({page})=>{
  await page.route('**/api/apps/**/entities/Project**',route=>route.fulfill({json:[project]}));
  await page.route('**/functions/reciclaversoAnalytics?view=analytics',r=>r.fulfill({status:503,json:{erro:'Teste offline'}}));
  await page.route('**/api/apps/**/functions/syntheticTelemetry',route=>route.fulfill({json:{partidas:5,maior_pontuacao:300,origem:'SINTETICA'}}));
  await page.route('**/api/apps/**/entities/User/me**',route=>route.fulfill({status:401,json:{message:'Entre na conta'}}));
});
const pages = {'/':'Miniverso','/projetos':'Projetos','/realidade-virtual':'Realidade Virtual',
  '/realidade-aumentada':'Realidade Aumentada','/telas-interativas':'Telas Interativas','/locacao-oculos-vr':'Locação',
  '/politica-de-privacidade':'Privacidade','/kyusudoku':'Kyu Sudoku','/kyusudoku/privacy':'Privacy policy'};
for (const [path,title] of Object.entries(pages)) test(path,async({page})=>{
  await page.goto(path);await expect(page).toHaveTitle(new RegExp(title));
  await expect(page.locator('#root')).not.toBeEmpty();
});
test('case público não consulta telemetria',async({page})=>{
  const requests=[];
  page.on('request',r=>{if(r.url().includes('syntheticTelemetry')) requests.push(r.url())});
  await page.goto('/projeto-e-not');
  await expect(page).toHaveURL(/\/reciclaverso$/);
  await expect(page.getByRole('heading',{name:'Reciclaverso',exact:true})).toBeVisible();
  await expect(page.getByText('Pontuações do Reciclaverso')).toHaveCount(0);
  expect(requests).toHaveLength(0);
});
test('admin consulta sessões e abre o Swagger',async({page})=>{
  await page.route('**/api/apps/**/entities/User/me**',route=>route.fulfill({json:{id:'demo',role:'admin'}}));
  await page.route('**/functions/syntheticTelemetry',route=>route.fulfill({json:{partidas:1,maior_pontuacao:300,sessoes:[{partida_id:'sessao-demo',pontos:300}]}}));
  await page.route('**/functions/reciclaversoAnalytics?view=openapi',route=>route.fulfill({json:{openapi:'3.1.0',info:{title:'Contrato sintético',version:'1'},paths:{}}}));
  await page.goto('/admin');
  await page.getByRole('button',{name:'Telemetria',exact:true}).click();
  await page.getByRole('button',{name:'Demonstração',exact:true}).click();
  await expect(page.getByText('sessao-demo',{exact:false})).toBeVisible();
  await page.getByRole('button',{name:'Swagger da API'}).click();
  await expect(page.frameLocator('iframe').getByText('Contrato sintético',{exact:false}).first()).toBeVisible();
});
test('admin exige login',async({page})=>{
  await page.goto('/admin');
  await expect(page.getByRole('button',{name:'Entrar',exact:true})).toBeVisible();
  await page.route('**/api/apps/auth/login?**',route=>route.fulfill({body:'Login Google'}));
  await page.getByRole('button',{name:'Entrar com Google'}).click();
  await expect(page).toHaveURL(/\/api\/apps\/auth\/login\?app_id=/);
});
test('admin autenticado edita o projeto',async({page})=>{
  await page.route('**/api/apps/**/entities/User/me**',route=>route.fulfill({json:{id:'admin-demo',role:'admin'}}));
  await page.route('**/api/apps/**/entities/Project/demo',async route=>{
    expect(route.request().method()).toBe('PUT');
    const data=route.request().postDataJSON();
    expect(data.title).toBe('Reciclaverso revisado');
    await route.fulfill({json:{...project,...data}});
  });
  await page.goto('/admin');
  await page.getByRole('button',{name:'Editar Reciclaverso'}).click();
  await page.getByLabel('Nome do projeto').fill('Reciclaverso revisado');
  await page.getByLabel('Categoria').fill('Realidade virtual');
  await page.getByLabel('Descrição da imagem').fill('Esteira virtual');
  await page.getByLabel('Sobre o projeto').fill('Teste de edição');
  await page.getByRole('button',{name:'Salvar alterações'}).click();
  await expect(page.getByRole('status')).toHaveText('Projeto salvo no portfólio.');
  await expect(page.getByRole('link',{name:'Reciclaverso revisado'})).toBeVisible();
});

test('Vite apresenta dados observados no contrato de consulta administrativa',async({page})=>{
  const raw=readFileSync('docs/reciclaverso-mvp/partida-ci.json');
  const data=analisar([projetar({sha256:sha(raw),...conferir(raw)})]);
  await page.route('**/api/apps/**/entities/User/me**',route=>route.fulfill({json:{id:'fixture',role:'admin'}}));
  await page.route('**/functions/reciclaversoAnalytics?view=analytics',route=>route.fulfill({json:data}));
  await page.goto('/admin');await page.getByRole('button',{name:'Telemetria',exact:true}).click();
  await expect(page.getByText('1 partida(s) na coorte')).toBeVisible();
  await page.getByRole('button',{name:'Classificação',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Matriz de confusão'})).toBeVisible();
  await page.getByRole('button',{name:'Mostrar % por linha'}).click();
  await expect(page.locator('.an-diag').filter({hasText:'%'}).first()).toBeVisible();
  await page.getByRole('button',{name:'Exportação',exact:true}).click();
  await expect(page.getByRole('heading',{name:'Importar registros locais'})).toBeVisible();
});
