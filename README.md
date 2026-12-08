# Plataforma Miniverso

## Reciclaverso Analytics

Em **Admin → Telemetria**, a versão desta revisão oferece visão geral, desempenho, matriz de confusão, histórico e exportações CSV, XLSX e NDJSON. O Next.js analisa os selos locais. A versão preparada para Base44 recebe selos originais por importação administrativa autenticada e usa o mesmo interpretador. [Operação, evidências e publicação](docs/reciclaverso-analytics/README.md)


## Recebimento de partidas Unity no MVP local

O Next.js recebe o selo original em `POST /api/v1/reciclaverso/sessoes`, com `Content-Type: application/json`. A escrita dispensa autenticação. No painel local, abra **Telemetria → Partidas recebidas** para consultar ou exportar os registros com o login administrativo existente. A demonstração sintética usa a rota histórica. [Contrato, exemplos e Postman](docs/reciclaverso-mvp/README.md)


Site e portfólio de realidade virtual para empresas, com painel administrativo e demonstração de telemetria do Reciclaverso. O GitHub é a fonte do código. A produção roda no Base44. O ambiente Next.js com SQLite permite trabalhar offline com os mesmos componentes React.

## Produção e desenvolvimento

O [site publicado](https://miniverso-e7902ceb.base44.app/) usa Vite, entidades do Base44 e uma função de telemetria. Em [/admin](https://miniverso-e7902ceb.base44.app/admin), use o e-mail e a senha do aplicativo ou **Entrar com Google**, com uma conta que tenha papel de administrador. Os visitantes podem consultar o catálogo. As permissões de escrita são verificadas pelo Base44. O [case do Reciclaverso](https://miniverso-e7902ceb.base44.app/reciclaverso) é público. No admin, abra **Telemetria** para consultar sessões sintéticas e recordes ou **Swagger da API** para explorar o contrato. Criar projetos no portfólio não cria integrações.

Continue editando o repositório local. Com Node 24, execute `npm ci`. Para trabalhar offline, siga a seção abaixo. Para testar a interface com o backend hospedado, use `npm run dev:base44`. A compilação destinada à produção é `npm run build:base44`. A versão hospedada consome o catálogo do Base44, inclusive as capas cadastradas pelo admin.

Pushes e pull requests para a main executam os testes sintéticos, as compilações e a navegação automatizada no navegador. Após um push aprovado pelos testes, o job de publicação aplica os esquemas, as funções e os arquivos da compilação testada. O segredo BASE44_DEPLOY_TOKEN está no GitHub Actions. O deploy conserva os registros existentes nas entidades declaradas. Remover uma entidade do esquema requer planejar uma migração dos dados.

Na nuvem, a [API da demonstração](https://miniverso-e7902ceb.base44.app/api/apps/6b178264ef00889de7902ceb/functions/syntheticTelemetry) aceita GET com sessão Bearer de administrador para os resultados ou o contrato OpenAPI (parâmetro `view=openapi`) e POST com o cabeçalho X-Telemetry-Token para partidas geradas por `syntheticRun`. A chave exclusiva desse ambiente fica nos segredos do app. O SQLite local, as senhas antigas e os arquivos acadêmicos ficam fora do deploy.

## Executar localmente

1. Execute `npm ci`.
2. Crie um arquivo local `.env.local` com `MINIVERSO_TELEMETRY_TOKEN=<segredo aleatório>`. Para gerar o valor, use `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`.
3. Execute `npm run telemetry:seed` para carregar cinco partidas fictícias. É seguro repetir o comando.
4. Inicie com `npm run dev` e abra [o projeto Reciclaverso](http://127.0.0.1:4173/reciclaverso). Para o painel do portfólio, execute `npm run admin:init` uma vez e consulte o acesso gerado em .miniverso/acesso-admin.txt.

Admin → Telemetria mostra as sessões elegíveis, a quantidade e a maior pontuação. Para simular uma nova partida pela API, execute `node --env-file=.env.local scripts/send-demo.mjs 22` e clique em **Atualizar** no painel administrativo. Cada invocação com seed cria um UUID v4 novo. Se a entrega falhar, use `node --env-file=.env.local scripts/send-demo.mjs --retry` para transmitir novamente os bytes pendentes.

## Contrato de demonstração

`GET /api/telemetria/reciclaverso/v1` exige cookie de sessão administrativa e retorna origem, regra, sessões elegíveis, quantidade e máximo (null se vazio). Com `?view=openapi`, fornece o contrato ao Swagger privado. `POST` na mesma rota exige Bearer token, application/json e no máximo 32 KiB. O corpo contém uma partida completa no perfil reciclaverso-demo/1, gerada por server/synthetic-run.mjs, com seed inteira de 0 a 255, cinco apresentações, interações, cinco terminais por partida no total e fechamento. A regra fictícia demo-pontos/1 concede 100 pontos por acerto. O servidor confere o conteúdo contra o simulador e rejeita campos extras, dados reais declarados e pontuações inconsistentes.

Usar a serialização JSON do simulador. A resposta inclui UUID e SHA-256 dos bytes recebidos. Criação retorna 201, reenvio byte a byte idêntico retorna 200. Outra carga válida com o mesmo UUID retorna 409, preserva as duas versões e suspende a partida no agregado. Formato/domínio incompatível retorna 400 ou 422. A escrita fica desabilitada se o token não estiver configurado. O banco e a fila residem em .miniverso/ ou MINIVERSO_DATA_DIR. Para testar a API isoladamente, execute `npm run telemetry:test`. Para compilar o site, `npm run build`.

O simulador é para testes de integração local. O perfil é fechado e versionado; a instrumentação Unity, o aceite de participantes reais e a exportação científica dependem de validação separada.

