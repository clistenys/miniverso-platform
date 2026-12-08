# Reciclaverso · recebimento direto no MVP

## Executar e enviar

Na raiz da Miniverso Platform, com Node 24, execute `npm ci` e `npm run dev`. O endereço padrão no computador é `http://127.0.0.1:4173/api/v1/reciclaverso/sessoes`. O único header de aplicação exigido no POST é `Content-Type: application/json`. O servidor obtém o UUID em `partida_id`.

No Postman, importe [a collection](Reciclaverso.postman_collection.json), deixe **Authorization → No Auth** e clique em **Send**. O corpo incluído contém os bytes de um prefixo sintético. Para a partida completa, envie [partida-ci.json](partida-ci.json) como **Body → binary** e mantenha o mesmo Content-Type. No PowerShell, a partir da raiz do projeto:

```powershell
curl.exe -i -H "Content-Type: application/json" --data-binary "@docs/reciclaverso-mvp/prefixo-ci.json" http://127.0.0.1:4173/api/v1/reciclaverso/sessoes
```

Exemplo do ACK de primeiro recebimento, HTTP 201:

```json
{"partida_id":"00000000-0000-4000-8000-000000000002","sha256":"6db142fb235d318b98b526388d31cecdf2084cbf702196f2076a96c640448306","estado":"Persistida","conflito":false}
```

No computador, HTTP é permitido para desenvolvimento em loopback, com hostname local. Para HTTPS local, o Next suporta `npx next dev --experimental-https -H 127.0.0.1 -p 4173`. Para uso futuro pelo Quest, configure uma URL HTTPS alcançável pelo aparelho, com certificado válido para o hostname e CA confiável no Android. O endereço 127.0.0.1 visto pelo headset pertence ao headset. A rota aceita TLS no socket do servidor e ignora cabeçalhos de protocolo autodeclarados. Esta entrega foi exercitada via HTTP local e não ativou acesso pela LAN.

## Adequar o Unity

1. Finalizar a partida em `miniverso-local/1`, preservar o arquivo selado e colocá-lo na outbox. O fluxo de gravação incremental e recuperação permanece.
2. Substituir o destino histórico por `/api/v1/reciclaverso/sessoes` na URL base do ambiente. Enviar os bytes do arquivo com UploadHandlerRaw ou equivalente e apenas o tipo de mídia JSON. Retirar as pré-condições de instalação, credencial e lote, inclusive os estados de espera correspondentes no cliente.
3. Conferir UUID e SHA-256 da resposta contra o arquivo enviado. Marcar a entrega como confirmada apenas após correspondência. Após timeout, perda de ACK ou 5xx, reenviar os mesmos bytes com espera progressiva.
4. Em 201 o servidor gravou uma nova sessão. Em 200 já possuía esses bytes. Em 409 preservou uma nova variante do mesmo UUID. Guardar a ocorrência para diagnóstico. Se um reenvio conhecido retornar 200 com `conflito:true`, a variante já está armazenada e o UUID continua excluído da análise técnica elegível.
5. Em 400 revisar JSON/UTF-8. Em 422 revisar esquema, seed, plano, digest da configuração, temporalidade e desfechos. Em 413 preservar o selo inteiro e revisar o teto de 256 KiB. Em 415 corrigir o Content-Type. Um 403 por transporte exige HTTPS fora do desenvolvimento local. Nenhuma dessas respostas requer provisionar o headset.

## Validação e análise

O servidor aceita novos UUIDs v4, seeds uint64 decimais canônicas, configurações compatíveis e as quatro proveniências do formato. A versão identifica a semântica suportada do PCG32, Shuffle Bag, categorias e regras comerciais. O digest da configuração usa os bytes lexicais do objeto parametros conforme o produtor C#. A identidade de transporte usa os bytes do arquivo inteiro. Editar ou reformatar um JSON pode alterar ambos. A cadeia do diário pode ser auditada com os frames originais quando disponíveis.

O snapshot completo permite reconstruir indicadores e pontos. O cabeçalho técnico reduzido de um prefixo recuperado admite eventos independentes de calibração, preserva cobertura parcial e não contribui para a análise principal. Um selo completo interrompido conserva os acontecimentos observados. A origem é declarada pelo produtor. O MVP não autentica sua autoria nem atribui elegibilidade científica automática. Dados pessoais de leads não fazem parte do contrato de partidas.

O painel local usa o mesmo login em `/admin`. Em **Telemetria**, consulte **Partidas recebidas**, **Swagger da API** ou **Exportar partidas**. O GET da rota principal exige cookie administrativo. Com `?view=exportar`, retorna NDJSON com uma linha por variante, contendo os bytes em base64, selo primário, indicadores reconstruídos, origem, estado e elegibilidade. Agrupar análises por configuração efetivamente executada e separar origens técnicas de gameplay. O GET com `?view=openapi` retorna a [especificação](openapi.json).

## Inventário do caminho ativo

| Componente anterior | Situação no MVP |
|---|---|
| Bearer, API key, cadastro por instalação, ativação, renovação e revogação | Removidos do caminho de envio. O cliente posta diretamente no Next.js. |
| Pareamento HML02, RSA, desafio e prova de posse | Históricos preservados. O servidor do MVP não importa nem executa esses módulos. |
| Aprovação de lote e listas de UUIDs, hashes, seeds ou snapshots | Substituídas por validação estrutural, semântica e digest dos bytes recebidos. |
| Serviço e bancos isolados de bancada | O MVP usa o processo Next.js e o SQLite do backend existente, com tabela própria para os selos. |
| Login e consulta administrativa | Reutilizam o cookie e a sessão da Platform. |
| API antiga e perfil sintético de demonstração | Continuam acessíveis como demonstração separada. O cliente Unity do MVP usa exclusivamente a rota v1 de sessões. |

## Conferir a entrega

O ZIP contém os arquivos novos ou alterados, com seus caminhos relativos à raiz do repositório (base Git 84de435). Aplicar sobre essa base. Rodar `npm ci`, `npm run build` e `node --test scripts/test-reciclaverso-mvp.mjs scripts/test-telemetry.mjs`. A suíte sobe o Next.js compilado em loopback, usa banco temporário com o login normal da aplicação e encerra o processo ao final. A collection foi conferida pelo corpo que efetivamente enviou o teste HTTP. Não foi executada a interface gráfica do Postman nem uma nova build Unity.
