# Plataforma Miniverso

## Testar a API do Reciclaverso no Postman

**[Importar a Collection pronta (JSON bruto)](https://raw.githubusercontent.com/clistenys/miniverso-platform/main/docs/reciclaverso-mvp/Reciclaverso.postman_collection.json)** · [Ver o template no repositório](docs/reciclaverso-mvp/Reciclaverso.postman_collection.json)

1. No Postman, clique em **Import**, cole o endereço do link **JSON bruto** acima e confirme a importação. Também é possível baixar o arquivo e selecioná-lo em **Import → Files**.
2. Abra a Collection **Miniverso · Reciclaverso MVP**. As duas requisições já contêm URL, cabeçalho e corpo. Use **No environment** para aproveitar as variáveis da própria Collection.
3. Para experimentar no computador, execute `npm ci` e `npm run dev` na raiz do repositório com Node 24. Abra **Receber prefixo de teste** e clique em **Send**. O exemplo local é um registro diagnóstico.
4. Para gravar no serviço publicado, abra **Online — Registrar exemplo técnico de 6 segundos** e clique em **Send**. Essa ação persiste uma partida identificada como ensaio sintético e pode alterar os indicadores técnicos do painel. Clique em **Send** novamente com o mesmo corpo para conferir a idempotência. A aba **Test Results** verifica o recibo do exemplo incluído.

| Destino | Método | URL |
|---|---|---|
| Local | POST | `http://127.0.0.1:4173/api/v1/reciclaverso/sessoes` |
| Miniverso online | POST | `https://miniverso-e7902ceb.base44.app/api/apps/6b178264ef00889de7902ceb/functions/reciclaversoAnalytics` |

**Para enviar um arquivo do Unity**, abra uma cópia da requisição correspondente, selecione **Authorization → No Auth**, configure **Headers → Content-Type** como `application/json` e escolha o arquivo `.sealed` em **Body → binary**. Use a URL sem parâmetros e envie o selo inteiro, até **256 KiB**. O SHA-256 identifica os bytes exatos, inclusive espaços e quebras de linha. Se usar o teste automatizado da requisição online com outro arquivo, ajuste o UUID e o digest esperados em **Scripts → Post-response**.

**Como interpretar a resposta.** Para o exemplo online incluído, o primeiro recebimento retorna HTTP `201` com este JSON:

```json
{
  "partida_id": "a41897de-7740-42f2-b011-be28bd42774b",
  "sha256": "b51f3863b25d836fcdf97e5029a88643dd3867d48669424a083f42d2b5fb4efd",
  "estado": "Persistida",
  "conflito": false
}
```

| HTTP | O que fazer |
|---|---|
| `201` / `200` | Confira UUID e SHA-256. O estado é `Persistida` no primeiro envio e `Confirmada` na repetição. Como o exemplo tem UUID fixo, sua primeira tentativa pode retornar `200` se outra pessoa já o enviou. |
| `409` | O UUID já existe com conteúdo diferente. Preserve o arquivo e confira o digest. |
| `400` / `422` | Confira o JSON e o campo `erro` da resposta. Um selo precisa respeitar a estrutura, a configuração e a sequência de eventos do jogo. |
| `413` / `415` | Confira o tamanho e o tipo de conteúdo. Envie os bytes originais com `application/json`. |
| Timeout / `5xx` | Reenvie os mesmos bytes e confira o recibo. |

**Para consultar o resultado**, entre no [painel online](https://miniverso-e7902ceb.base44.app/admin) e abra **Telemetria → Partidas**. Em uma consulta administrativa autorizada pelo Postman, use o mesmo endereço online com método `GET`, parâmetro `view=analytics` e a sessão Bearer de administrador da aplicação. Para os detalhes de um selo, use `view=detalhe` e `digest` igual ao SHA-256 do recibo. Mantenha credenciais apenas no Postman Vault ou em valores locais. O POST de envio do Unity dispensa login.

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

