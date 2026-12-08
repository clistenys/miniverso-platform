# Reciclaverso Analytics

## Abrir o painel

Na plataforma Next.js local, execute `npm ci` e `npm run dev`, entre em `/admin` com a conta existente e abra **Telemetria**. A página pública do Reciclaverso continua sendo o case. Partidas entram pelo POST local já aceito. As abas consultam os registros observados do ambiente atual. A demonstração sintética possui uma aba própria.

A **Visão geral** mostra inventário, indicadores e séries diárias em UTC. **Desempenho** mostra distribuições, quartis e intervalos de interação. Em **Classificação**, compare a categoria apresentada com a lixeira de destino ou normalize a matriz por linha. Em **Partidas**, abra um UUID para consultar resíduos, eventos e divergências daquela variante. Use **Exportação** para baixar arquivos e, no Base44, importar os registros locais. O Swagger continua dentro da aba Telemetria.

## Ler os indicadores

- Um registro lógico corresponde a um SHA-256 dos bytes originais. Duas variantes do mesmo UUID contam como uma partida e dois registros. A existência de conflito é determinada antes dos filtros e impede que qualquer variante contribua para a coorte. Concluídas e interrompidas contam UUIDs sem conflito pelos estados Regular e InterrupcaoObservada. Prefixos recuperados permanecem diagnósticos.
- O inventário e o histórico usam todos os registros que correspondem aos filtros. A coorte principal exige elegibilidade reconstruída pelo interpretador, N positivo e ausência de conflito. Para impedir mistura de configurações e tipos de uso, a referência padrão é o registro elegível mais recente no recorte. Entram nos agregados apenas partidas da mesma proveniência e mesmo digest de configuração. Selecione outro digest ou origem para mudar a coorte.
- Datas são inclusivas por dia de criação UTC. Categoria e modelo selecionam resíduos e partidas com pelo menos uma apresentação correspondente. Pontuação, duração e combo são da partida inteira. No detalhe, eventos de instâncias alheias ao recorte ficam ocultos e os marcos globais continuam visíveis.
- N vem das apresentações, independentemente dos terminais. A matriz usa apenas A e E com destino observado. F, P e R aparecem nas distribuições dos cinco desfechos. A diagonal soma A e o restante soma E. Taxa agregada de acertos = ΣA / (ΣA + ΣE), efetividade = ΣA / ΣN e descarte = ΣP / ΣN. Em Desempenho, a média das taxas individuais tem uma observação válida por partida.
- Quartis usam interpolação linear no índice (n−1)p. O desvio padrão é amostral, com divisor n−1. Um denominador zero ou uma amostra insuficiente para o desvio produz valor ausente, exibido como travessão. Os intervalos usam o primeiro agarramento e o tempo efetivo de eventos observados da mesma instância. Incluem espera e movimento. O placar HUD e a soma algébrica dos deltas são fornecidos separadamente. O piso zero do HUD continua provisório.
- A proveniência é declarada. Testes, gameplay convencional e elegibilidade técnica são identificados separadamente. A amostra científica autorizada permanece vazia. As exportações contêm dados do contrato de telemetria e não buscam dados de leads.

## Levar registros locais ao Base44

1. No painel local, abra **Telemetria → Exportação → NDJSON original**. Ajuste os filtros e baixe. Cada linha contém o selo completo codificado em base64, UUID, digest e situação de conflito. Também é possível usar o arquivo Unity original .sealed ou .json.
2. Após a publicação aprovada, entre no admin do app Base44 e abra **Telemetria → Exportação → Importar registros locais**. Selecione os arquivos. O NDJSON é conferido linha a linha contra UUID e SHA-256. A função verifica o papel admin antes de consultar ou gravar, valida cada selo e mantém seus bytes no armazenamento privado. O cliente não envia metadados derivados como fonte de verdade.
3. Em falha parcial, o painel informa quantas linhas foram confirmadas. Corrija a causa e repita o arquivo. O digest identifica reenvios. Novas variantes do UUID são preservadas, assim como a marca de conflito de uma exportação parcial. Volte à Visão geral e confira os digests e o inventário. Base44 começa vazio até a primeira importação. Os ambientes não sincronizam automaticamente.
4. O headset continua enviando para o Next.js local. A função online exige o login administrativo em GET e POST.

## Exportações

O CSV utiliza UTF-8 com BOM, separador ponto e vírgula, aspas escapadas e proteção de conteúdo textual interpretável como fórmula. A aba Resumo do XLSX identifica a versão da transformação, filtros e coorte. O operador pode incluir Partidas, Resíduos, Eventos, Categorias, Modelos, Matriz, Estatísticas e Qualidade. Os identificadores, hashes e seeds são texto. Na exportação observada os campos numéricos válidos permanecem números e os indicadores inaplicáveis ficam em branco.

Os conjuntos de resíduos e eventos detalham as variantes no histórico filtrado. A classificação agregada e as estatísticas usam somente a coorte. O NDJSON preserva integralmente cada selo selecionado para possibilitar reimportação sem alterar digest. Detalhe, NDJSON e exportação detalhada buscam os eventos por digest sob demanda. A página de histórico recebe apenas resumos e os apresenta em páginas de dez linhas.

## Arquitetura e operação

O Next.js usa a mesma sessão administrativa e o SQLite existente. O Base44 ganha uma entidade aditiva ReciclaversoSeal, com acesso direto negado para todos os papéis de app, e a função reciclaversoAnalytics. Após verificar o administrador, ela usa o service role para associar UUID e SHA-256 a um arquivo privado. URLs temporárias para leitura ficam no servidor. A aplicação usa o mesmo componente React, o mesmo esquema e o mesmo interpretador nos dois ambientes. A geração da função compila o JSON Schema antecipadamente e gera JavaScript sem SQLite ou módulos Node de runtime.

Na primeira consulta online, a função pagina a entidade em lotes de 100 e lê até quatro arquivos privados simultaneamente. Um cache limitado de projeções imutáveis reduz leituras subsequentes na mesma instância. A resposta inicial transfere resumos das variantes e agregados ao navegador. Tempo de consulta e memória crescem com o acervo. Ainda não há medição de capacidade no serviço hospedado. Importações simultâneas iguais podem gerar cópias físicas no armazenamento Base44 sem índice único transacional. A leitura consolida o mesmo digest uma única vez. Uma falha entre upload e cadastro pode deixar um arquivo privado sem referência.

## Revisão e publicação

A entrega contém as alterações sobre 84de435, incluindo a integração local do MVP necessária ao painel. Depois da revisão, use o fluxo habitual do repositório. Em PR, o job de verificação executa regressões, compila Next e Vite, empacota a função administrativa e testa as rotas em Chromium. Em push aprovado na main, o job de publicação usa os artefatos do mesmo build e o secret de deploy já configurado. O script existente descobre automaticamente a nova entidade e a nova pasta de função. Os schemas históricos continuam presentes. A API local de escrita anônima não integra o bundle hospedado.

Para reproduzir a verificação local:

```text
npm ci
npm run build
npm run build:base44
node --test scripts/test-analytics.mjs scripts/test-reciclaverso-mvp.mjs scripts/test-telemetry.mjs
npx playwright install chromium
npx playwright test
```

O CI usa exemplos sintéticos isolados. Os selos originais e os relatórios de auditoria ficam sob custódia local.
