import {test,expect} from '@playwright/test';
const project={id:'demo',slug:'reciclaverso',title:'Reciclaverso',image:'/assets/miniverso/reciclaverso.webp',summary:'Projeto de teste'};
test.beforeEach(async({page})=>{
  await page.route('**/api/apps/**/entities/Project**',route=>route.fulfill({json:[project]}));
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
test('dashboard, atualização e rotas legadas',async({page})=>{
  await page.goto('/projeto-e-not');
  await expect(page).toHaveURL(/projeto-reciclaverso$/);
  const panel=page.getByRole('region',{name:'Pontuações do Reciclaverso'});
  await expect(panel).toContainText('Dados sintéticos');
  await expect(panel).toContainText('300');
  await panel.getByRole('button').click();
  await expect(panel).toContainText('300');
});
test('admin exige login',async({page})=>{
  await page.goto('/admin');await expect(page.getByRole('button',{name:'Entrar com Base44'})).toBeVisible();
});
