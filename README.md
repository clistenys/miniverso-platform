# Plataforma Miniverso

Site e portfólio de realidade virtual para empresas, com painel administrativo e demonstração de telemetria do Reciclaverso. Next.js com Pages Router e SQLite local via Node.js 24.

## Executar localmente

1. Execute `npm ci`.
2. Crie um arquivo local `.env.local` com `MINIVERSO_TELEMETRY_TOKEN=<segredo aleatório>`. Para gerar o valor, use `node -e "console.log(require('node:crypto').randomBytes(32).toString('hex'))"`.
3. Execute `npm run telemetry:seed` para carregar cinco partidas fictícias. É seguro repetir o comando.
4. Inicie com `npm run dev` e abra [o projeto Reciclaverso](http://127.0.0.1:4173/projeto-reciclaverso). Para o painel do portfólio, execute `npm run admin:init` uma vez e consulte o acesso gerado em .miniverso/acesso-admin.txt.

A página mostra o total de partidas sintéticas elegíveis e a maior pontuação. Para simular uma nova partida pela API, execute `node --env-file=.env.local scripts/send-demo.mjs 22` e clique em **Atualizar pontuações**. Cada invocação com seed cria um UUID v4 novo. Se a entrega falhar, use `node --env-file=.env.local scripts/send-demo.mjs --retry` para transmitir novamente os bytes pendentes.

## Contrato de demonstração

`GET /api/telemetria/reciclaverso/v1` retorna somente origem, regra, quantidade e máximo (null se vazio). `POST` na mesma rota exige Bearer token, application/json e no máximo 32 KiB. O corpo contém uma partida completa no perfil reciclaverso-demo/1, gerada por server/synthetic-run.mjs, com seed inteira de 0 a 255, cinco apresentações, interações, cinco terminais por partida no total e fechamento. A regra fictícia demo-pontos/1 concede 100 pontos por acerto. O servidor confere o conteúdo contra o simulador e rejeita campos extras, dados reais declarados e pontuações inconsistentes.

Usar a serialização JSON do simulador. A resposta inclui UUID e SHA-256 dos bytes recebidos. Criação retorna 201, reenvio byte a byte idêntico retorna 200. Outra carga válida com o mesmo UUID retorna 409, preserva as duas versões e suspende a partida no agregado. Formato/domínio incompatível retorna 400 ou 422. A escrita fica desabilitada se o token não estiver configurado. O banco e a fila residem em .miniverso/ ou MINIVERSO_DATA_DIR. Para testar a API isoladamente, execute `npm run telemetry:test`. Para compilar o site, `npm run build`.

O simulador é para testes de integração local. O perfil é fechado e versionado; a instrumentação Unity, o aceite de participantes reais e a exportação científica dependem de validação separada.
