export default function Page() {
  return (
    <>
      <a className="skip" href="#main" data-i18n="skip">
        Skip to content
      </a>

      <header className="top">
        <div className="wrap">
          <a className="brand" href="/kyusudoku">
            <img
              src="/kyusudoku/assets/img/selo-128.webp"
              alt=""
              width="36"
              height="36"
            />
            <span>Kyu Sudoku</span>
          </a>
          <nav className="nav" aria-label="Kyu Sudoku">
            <a href="/kyusudoku#features" data-i18n="nav.features">
              Features
            </a>
            <a href="/kyusudoku#screens" data-i18n="nav.screens">
              Screenshots
            </a>
            <a
              href="/kyusudoku/privacy"
              aria-current="page"
              data-i18n="nav.privacy"
            >
              Privacy
            </a>
          </nav>
          <div className="langs" role="group" aria-label="Language / Idioma">
            <button type="button" data-set-lang="en" aria-pressed="true">
              EN
            </button>
            <button type="button" data-set-lang="pt" aria-pressed="false">
              PT
            </button>
            <button type="button" data-set-lang="es" aria-pressed="false">
              ES
            </button>
          </div>
        </div>
      </header>

      <main id="main" className="policy">
        <div className="wrap">
          <article data-lang="en" lang="en">
            <h1>Privacy policy · Kyu Sudoku</h1>
            <p className="updated">Last updated: October 19, 2026</p>

            <h2>1. Who we are</h2>
            <p>
              Kyu Sudoku is developed by <strong>Melted Studio</strong> (Melted
              Studio de Inovação e Tecnologia Ltda., CNPJ 45.659.850/0001-34,
              SHN Quadra 2, Bloco F, Edifício Executive Office Tower, sala 625,
              Plano Piloto, Brasília/DF, CEP 70.702-060, Brazil) ("we", "us").
              Under data protection laws, Melted Studio is the controller of the
              processing described in this policy that depends on us.
            </p>
            <p>
              Privacy contact:{" "}
              <a href="mailto:contato@melted.studio">contato@melted.studio</a>
            </p>

            <h2>2. Summary</h2>
            <ul>
              <li>
                Your progress, your game in progress and your settings stay{" "}
                <strong>on your device</strong>. We do not receive them.
              </li>
              <li>
                <strong>The app sends no game data to anyone.</strong> Your
                records are yours alone, stored on the headset. If cloud backup
                is on for your Meta account, the headset system keeps an
                encrypted copy of this data in your account (section 3).
              </li>
              <li>
                The app uses the Meta platform only to{" "}
                <strong>confirm that you own the app</strong>.
              </li>
              <li>
                The mixed reality view (passthrough) and hand, controller and
                head tracking are used <strong>in real time only</strong>, so
                you can play. The app does not record or send any of it.
              </li>
              <li>
                <strong>
                  No ads. No selling of data. No account of our own. No server
                  of our own. No analytics tools.
                </strong>
              </li>
            </ul>

            <h2>3. Data that stays on your device</h2>
            <p>The app stores on the headset itself:</p>
            <ul>
              <li>
                <strong>Progress:</strong> records per level (best time, best
                score, wins and mistake-free games), win counters per mode,
                number of days with a win, Daily challenge streak, the dates
                (day only) of your last win and your last Daily challenge, your
                bonsai garden (species, growth, blossoms, saved pouches,
                Collection, and the start and completion dates of each tree) and
                a random number that generates your bonsai trees.
              </li>
              <li>
                <strong>Game in progress:</strong> the puzzle, the digits and
                notes you placed, the time, mistakes and hints used, so you can
                pick up where you left off.
              </li>
              <li>
                <strong>Settings:</strong> language, music and sound on/off,
                playing hand (right or left), board theme, space (mixed reality
                or Loft) and board size.
              </li>
            </ul>
            <p>
              This data does not identify you, is not sent off the device by the
              app and never reaches us. On the device, it is deleted when you
              uninstall the app or clear its data in the headset settings.
            </p>
            <p>
              <strong>Cloud backup:</strong> if cloud backup is on for your Meta
              account, the headset system keeps an encrypted copy of this data
              on Meta's servers, so you can restore it when you reinstall the
              app or switch headsets. We have no access to that copy. You can
              turn backup off in the headset settings and delete the copies on
              your Meta account's backups page.
            </p>

            <h2>4. Purchase check through the Meta platform</h2>
            <p>
              Kyu Sudoku is distributed through the Meta Horizon Store. When it
              starts, the app asks the Meta platform whether your account is
              entitled to use the app. The headset system answers, based on your
              Meta account. The check also works offline.
            </p>
            <p>
              The app only receives the answer ("entitled" or "not entitled").
              It does not receive your account identifier, your name or your
              payment details. If Meta reports that there is no purchase, the
              app shows a notice and closes.
            </p>
            <p>
              Buying, installing and using apps on the store and the headset are
              handled by Meta under its own policies:{" "}
              <a
                href="https://www.meta.com/legal/privacy-policy/"
                rel="noopener"
              >
                Supplemental Meta Platforms Technologies Privacy Policy
              </a>
              .
            </p>

            <h2>5. Sensors and mixed reality</h2>
            <ul>
              <li>
                <strong>Passthrough (mixed reality):</strong> the view of your
                surroundings is composed by the headset system. The app{" "}
                <strong>has no access</strong> to camera images and does not
                record, store or send images of your surroundings.
              </li>
              <li>
                <strong>Hands, controllers and head:</strong> the position of
                your hands, controllers and head is used in real time so you can
                touch the board, the buttons and the tray, and to place the
                board and the Loft in front of you. This data is not stored or
                sent by the app.
              </li>
              <li>
                <strong>What the app does not use:</strong> microphone, camera
                access, location, room or furniture mapping, spatial anchors,
                eye, face or body tracking.
              </li>
            </ul>

            <h2>6. Why we use data and on what legal basis</h2>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Purpose</th>
                    <th>Data</th>
                    <th>Legal basis (GDPR / LGPD)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Run the game and remember your progress</td>
                    <td>
                      local data (section 3), real-time sensors (section 5)
                    </td>
                    <td>
                      performance of the contract to use the app (GDPR art.
                      6(1)(b); LGPD art. 7, V)
                    </td>
                  </tr>
                  <tr>
                    <td>Confirm the purchase</td>
                    <td>
                      the Meta platform's answer about your account (section 4)
                    </td>
                    <td>
                      performance of the contract and legitimate interest in
                      protecting the app against unauthorized copies (GDPR art.
                      6(1)(b) and (f); LGPD art. 7, V and IX)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              We do not use your data for advertising, behavioral profiling or
              automated decisions that affect you.
            </p>

            <h2>7. Sharing</h2>
            <ul>
              <li>
                <strong>Meta:</strong> runs the store, the purchase check
                (section 4) and, if you keep it on, the headset's cloud backup
                (section 3).
              </li>
              <li>
                <strong>Authorities:</strong> when required by law.
              </li>
            </ul>
            <p>
              We do not sell, rent or trade personal data. The app does not send
              game data to anyone, including us.
            </p>
            <p>
              <strong>International transfers:</strong> the purchase check is
              performed by Meta, which may process your account data outside
              Brazil and outside the European Economic Area, under the
              safeguards described in Meta's policy.
            </p>

            <h2>8. How long we keep data</h2>
            <ul>
              <li>
                <strong>Data on your device:</strong> until you uninstall the
                app or clear its data.
              </li>
              <li>
                <strong>Cloud backup copies:</strong> kept in your Meta account
                until you delete them, under the retention periods in Meta's
                policy. We do not receive them.
              </li>
              <li>
                <strong>Your Meta account data:</strong> kept by Meta, under the
                retention periods in its policy. We do not receive it.
              </li>
            </ul>

            <h2>9. Children</h2>
            <p>
              On the store, Kyu Sudoku is listed for{" "}
              <strong>teens and adults (13 and over)</strong>. The content has
              nothing inappropriate, but the game is not directed at children
              and does not ask players for any data. Access by children and
              preteens to the headset and the store follows Meta account rules
              and parental controls. If you are a parent or guardian and believe
              a child's data was processed improperly, contact us (section 1).
            </p>

            <h2>10. Your rights</h2>
            <p>
              <strong>Under the GDPR (EU/EEA)</strong>, you may request access,
              rectification, erasure, restriction of processing, data
              portability, and you may object to processing. You may also lodge
              a complaint with your local data protection authority.
            </p>
            <p>
              <strong>Under the LGPD (Brazil)</strong>, you may request:
              confirmation that we process your data; access; correction;
              anonymization, blocking or deletion of unnecessary or
              non-compliant data; portability; information about who we share
              data with; deletion of data processed based on consent and
              withdrawal of consent; and review of automated decisions. You may
              also file a complaint with the Brazilian National Data Protection
              Authority (ANPD).
            </p>
            <p>
              <strong>How to exercise your rights:</strong>
            </p>
            <ul>
              <li>
                <strong>Data on your device:</strong> it is under your control.
                To delete it, uninstall the app or clear its data in the headset
                settings.
              </li>
              <li>
                <strong>Cloud backup:</strong> turn it off in the headset
                settings and delete the copies on your Meta account's backups
                page.
              </li>
              <li>
                <strong>Your Meta account data:</strong> use Meta's privacy
                tools, listed in its policy.
              </li>
              <li>
                <strong>With us:</strong> write to{" "}
                <a href="mailto:contato@melted.studio">contato@melted.studio</a>
                . Since we do not receive any data from the app, our reply will
                usually confirm this and point you to the right place. We reply
                within 15 days.
              </li>
            </ul>

            <h2>11. Security</h2>
            <p>
              The app has no server of its own and does not transmit your data.
              Game data stays in the headset storage, protected by the system.
            </p>

            <h2>12. Changes to this policy</h2>
            <p>
              If this policy changes (for example, if a new feature processes
              other data), we will publish the new version at this same address,
              with an updated date, <strong>before</strong> the app version that
              brings the change. Important changes will also be announced on the
              app's store page.
            </p>

            <h2>13. Contact</h2>
            <p>
              Melted Studio: Melted Studio de Inovação e Tecnologia Ltda.
              <br />
              Email:{" "}
              <a href="mailto:contato@melted.studio">contato@melted.studio</a>
              <br />
              Address: SHN Quadra 2, Bloco F, Edifício Executive Office Tower,
              sala 625, Plano Piloto, Brasília/DF, CEP 70.702-060, Brazil
            </p>
          </article>

          <article data-lang="pt" lang="pt-BR" hidden>
            <h1>Política de privacidade · Kyu Sudoku</h1>
            <p className="updated">Última atualização: 19 de outubro de 2026</p>

            <h2>1. Quem somos</h2>
            <p>
              O Kyu Sudoku é desenvolvido pela <strong>Melted Studio</strong>{" "}
              (Melted Studio de Inovação e Tecnologia Ltda., CNPJ
              45.659.850/0001-34, SHN Quadra 2, Bloco F, Edifício Executive
              Office Tower, sala 625, Plano Piloto, Brasília/DF, CEP
              70.702-060), aqui chamada de "nós". Para as leis de proteção de
              dados, a Melted Studio é a responsável (controladora) pelos
              tratamentos descritos nesta política que dependem dela.
            </p>
            <p>
              Contato sobre privacidade:{" "}
              <a href="mailto:contato@melted.studio">contato@melted.studio</a>
            </p>

            <h2>2. Resumo</h2>
            <ul>
              <li>
                Seu progresso, a partida em andamento e suas preferências ficam{" "}
                <strong>no seu aparelho</strong>. Nós não recebemos esses dados.
              </li>
              <li>
                <strong>O app não envia dados de jogo para ninguém.</strong> Os
                recordes são só seus, guardados no headset. Se o backup na nuvem
                da sua conta Meta estiver ligado, o sistema do headset guarda
                uma cópia criptografada desses dados na sua conta (seção 3).
              </li>
              <li>
                O app usa a plataforma Meta só para{" "}
                <strong>confirmar que você tem o app</strong>.
              </li>
              <li>
                A imagem da realidade mista (passthrough) e o rastreamento de
                mãos, controles e cabeça são usados <strong>só na hora</strong>,
                para você jogar. O app não grava nem envia nada disso.
              </li>
              <li>
                <strong>
                  Sem anúncios. Sem venda de dados. Sem conta própria. Sem
                  servidor próprio. Sem ferramentas de análise de uso.
                </strong>
              </li>
            </ul>

            <h2>3. Dados que ficam no seu aparelho</h2>
            <p>O app guarda no armazenamento do próprio headset:</p>
            <ul>
              <li>
                <strong>Progresso:</strong> recordes por nível (melhor tempo,
                melhor pontuação, vitórias e partidas sem erro), contadores de
                vitórias por modo, quantidade de dias com vitória, sequência do
                Desafio do dia, as datas (só o dia) da última vitória e do
                último Desafio do dia, o jardim de bonsais (espécie,
                crescimento, flores, saquinhos guardados, Coleção e as datas de
                início e de conclusão de cada árvore) e um número aleatório que
                gera os seus bonsais.
              </li>
              <li>
                <strong>Partida em andamento:</strong> o puzzle, os números e
                anotações que você colocou, o tempo, os erros e as dicas usadas,
                para você continuar de onde parou.
              </li>
              <li>
                <strong>Preferências:</strong> idioma, música e som ligados ou
                desligados, mão que joga (direita ou esquerda), tema do
                tabuleiro, ambiente (realidade mista ou Loft) e tamanho do
                tabuleiro.
              </li>
            </ul>
            <p>
              Esses dados não identificam você, não saem do aparelho pelo app e
              não são enviados para nós. No aparelho, eles são apagados quando
              você desinstala o app ou limpa os dados dele nas configurações do
              headset.
            </p>
            <p>
              <strong>Backup na nuvem:</strong> se o backup na nuvem estiver
              ativo na sua conta Meta, o sistema do headset guarda uma cópia
              criptografada desses dados nos servidores da Meta, para você
              recuperá-los ao reinstalar o app ou trocar de aparelho. Nós não
              temos acesso a essa cópia. Você pode desligar o backup nas
              configurações do headset e apagar as cópias na página de backups
              da sua conta Meta.
            </p>

            <h2>4. Verificação de compra pela plataforma Meta</h2>
            <p>
              O Kyu Sudoku é distribuído pela loja da Meta (Meta Horizon Store).
              Ao abrir, o app pergunta à plataforma Meta se a sua conta tem
              direito de usar o app. Quem responde é o sistema do headset, a
              partir da sua conta Meta. A verificação funciona também sem
              internet.
            </p>
            <p>
              O app recebe só a resposta ("tem direito" ou "não tem"). Ele não
              recebe o identificador da sua conta, seu nome nem seus dados de
              pagamento. Se a Meta informar que a compra não existe, o app
              mostra um aviso e fecha.
            </p>
            <p>
              A compra, a instalação e o uso de apps na loja e no headset são
              tratados pela Meta segundo as políticas dela:{" "}
              <a
                href="https://www.meta.com/legal/privacy-policy/"
                rel="noopener"
              >
                Política de Privacidade complementar das Meta Platforms
                Technologies
              </a>
              .
            </p>

            <h2>5. Sensores e realidade mista</h2>
            <ul>
              <li>
                <strong>Passthrough (realidade mista):</strong> a imagem do seu
                ambiente é composta pelo sistema do headset. O app{" "}
                <strong>não tem acesso</strong> às imagens das câmeras e não
                grava, não guarda e não envia imagens do seu ambiente.
              </li>
              <li>
                <strong>Mãos, controles e cabeça:</strong> a posição das mãos,
                dos controles e da cabeça é usada em tempo real para você tocar
                no tabuleiro, nos botões e na bandeja, e para posicionar o
                tabuleiro e o Loft na sua frente. Esses dados não são guardados
                nem enviados pelo app.
              </li>
              <li>
                <strong>O que o app não usa:</strong> microfone, acesso às
                câmeras, localização, mapeamento da sala ou dos móveis, âncoras
                espaciais, rastreamento de olhos, rosto ou corpo.
              </li>
            </ul>

            <h2>6. Para que usamos os dados e com que base legal</h2>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Finalidade</th>
                    <th>Dados</th>
                    <th>Base legal (LGPD / GDPR)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Fazer o jogo funcionar e lembrar o seu progresso</td>
                    <td>
                      dados locais (seção 3), sensores em tempo real (seção 5)
                    </td>
                    <td>
                      execução do contrato de uso do app (LGPD art. 7º, V; GDPR
                      art. 6(1)(b))
                    </td>
                  </tr>
                  <tr>
                    <td>Confirmar a compra do app</td>
                    <td>
                      resposta da plataforma Meta sobre a sua conta (seção 4)
                    </td>
                    <td>
                      execução do contrato e legítimo interesse em proteger o
                      app contra cópias não autorizadas (LGPD art. 7º, V e IX;
                      GDPR art. 6(1)(b) e (f))
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              Não usamos seus dados para publicidade, para criar perfis de
              comportamento nem para decisões automatizadas que afetem você.
            </p>

            <h2>7. Compartilhamento</h2>
            <ul>
              <li>
                <strong>Meta:</strong> opera a loja, a verificação de compra
                (seção 4) e, se você mantiver ligado, o backup na nuvem do
                headset (seção 3).
              </li>
              <li>
                <strong>Autoridades:</strong> se a lei exigir.
              </li>
            </ul>
            <p>
              Não vendemos, não alugamos e não trocamos dados pessoais. O app
              não envia dados de jogo para ninguém, nem para nós.
            </p>
            <p>
              <strong>Transferência internacional:</strong> a verificação de
              compra é feita pela Meta, que pode tratar os dados da sua conta
              fora do Brasil e fora do Espaço Econômico Europeu, segundo as
              garantias descritas na política da Meta.
            </p>

            <h2>8. Por quanto tempo</h2>
            <ul>
              <li>
                <strong>Dados no aparelho:</strong> até você desinstalar o app
                ou limpar os dados dele.
              </li>
              <li>
                <strong>Cópias do backup na nuvem:</strong> ficam na sua conta
                Meta até você apagá-las, pelos prazos da política da Meta. Nós
                não as recebemos.
              </li>
              <li>
                <strong>Dados da sua conta Meta:</strong> ficam com a Meta,
                pelos prazos da política dela. Nós não os recebemos.
              </li>
            </ul>

            <h2>9. Crianças</h2>
            <p>
              Na loja, o Kyu Sudoku é indicado para{" "}
              <strong>adolescentes e adultos (13 anos ou mais)</strong>. O
              conteúdo não tem nada impróprio, mas o jogo não é direcionado a
              crianças e não pede nenhum dado a quem joga. O acesso de crianças
              e pré-adolescentes ao headset e à loja segue as regras e os
              controles parentais das contas Meta. Se você é responsável por uma
              criança e acredita que dados dela foram tratados de forma
              indevida, fale com a gente pelo contato da seção 1.
            </p>

            <h2>10. Seus direitos</h2>
            <p>
              <strong>Pela LGPD (Brasil)</strong>, você pode pedir: confirmação
              de que tratamos seus dados; acesso; correção; anonimização,
              bloqueio ou eliminação de dados desnecessários ou tratados em
              desconformidade; portabilidade; informação sobre com quem
              compartilhamos; eliminação de dados tratados com base em
              consentimento e revogação do consentimento; e revisão de decisões
              automatizadas. Você também pode reclamar à Autoridade Nacional de
              Proteção de Dados (ANPD).
            </p>
            <p>
              <strong>Pelo GDPR (União Europeia/EEE)</strong>, você pode pedir:
              acesso, retificação, apagamento, limitação do tratamento,
              portabilidade e oposição. Você também pode reclamar à autoridade
              de proteção de dados do seu país.
            </p>
            <p>
              <strong>Como exercer:</strong>
            </p>
            <ul>
              <li>
                <strong>Dados no aparelho:</strong> estão sob seu controle. Para
                apagá-los, desinstale o app ou limpe os dados dele nas
                configurações do headset.
              </li>
              <li>
                <strong>Backup na nuvem:</strong> desligue nas configurações do
                headset e apague as cópias na página de backups da sua conta
                Meta.
              </li>
              <li>
                <strong>Dados da sua conta Meta:</strong> use as ferramentas de
                privacidade da Meta, indicadas na política dela.
              </li>
              <li>
                <strong>Com a gente:</strong> escreva para{" "}
                <a href="mailto:contato@melted.studio">contato@melted.studio</a>
                . Como não recebemos dados do app, a resposta normalmente
                confirma isso e indica o caminho certo. Respondemos em até 15
                dias.
              </li>
            </ul>

            <h2>11. Segurança</h2>
            <p>
              O app não tem servidor próprio e não transmite seus dados. Os
              dados de jogo ficam no armazenamento do headset, protegido pelo
              sistema.
            </p>

            <h2>12. Alterações nesta política</h2>
            <p>
              Se esta política mudar (por exemplo, se um recurso novo passar a
              tratar outros dados), publicaremos a nova versão neste mesmo
              endereço, com a data atualizada, <strong>antes</strong> da versão
              do app que trouxer a mudança. Mudanças importantes também serão
              avisadas na página do app na loja.
            </p>

            <h2>13. Contato</h2>
            <p>
              Melted Studio: Melted Studio de Inovação e Tecnologia Ltda.
              <br />
              E-mail:{" "}
              <a href="mailto:contato@melted.studio">contato@melted.studio</a>
              <br />
              Endereço: SHN Quadra 2, Bloco F, Edifício Executive Office Tower,
              sala 625, Plano Piloto, Brasília/DF, CEP 70.702-060
            </p>
          </article>

          <article data-lang="es" lang="es" hidden>
            <h1>Política de privacidad · Kyu Sudoku</h1>
            <p className="updated">
              Última actualización: 19 de octubre de 2026
            </p>

            <h2>1. Quiénes somos</h2>
            <p>
              Kyu Sudoku es desarrollado por <strong>Melted Studio</strong>{" "}
              (Melted Studio de Inovação e Tecnologia Ltda., CNPJ
              45.659.850/0001-34, SHN Quadra 2, Bloco F, Edifício Executive
              Office Tower, sala 625, Plano Piloto, Brasília/DF, CEP 70.702-060,
              Brasil), en adelante "nosotros". Según las leyes de protección de
              datos, Melted Studio es la responsable del tratamiento descrito en
              esta política que depende de nosotros.
            </p>
            <p>
              Contacto de privacidad:{" "}
              <a href="mailto:contato@melted.studio">contato@melted.studio</a>
            </p>

            <h2>2. Resumen</h2>
            <ul>
              <li>
                Tu progreso, la partida en curso y tus preferencias se quedan{" "}
                <strong>en tu dispositivo</strong>. Nosotros no recibimos esos
                datos.
              </li>
              <li>
                <strong>La app no envía datos de juego a nadie.</strong> Tus
                récords son solo tuyos y se guardan en el visor. Si la copia de
                seguridad en la nube de tu cuenta Meta está activada, el sistema
                del visor guarda una copia cifrada de estos datos en tu cuenta
                (sección 3).
              </li>
              <li>
                La app usa la plataforma Meta solo para{" "}
                <strong>confirmar que tienes la app</strong>.
              </li>
              <li>
                La imagen de realidad mixta (passthrough) y el seguimiento de
                manos, controles y cabeza se usan{" "}
                <strong>solo en tiempo real</strong>, para que puedas jugar. La
                app no graba ni envía nada de eso.
              </li>
              <li>
                <strong>
                  Sin anuncios. Sin venta de datos. Sin cuenta propia. Sin
                  servidor propio. Sin herramientas de análisis de uso.
                </strong>
              </li>
            </ul>

            <h2>3. Datos que se quedan en tu dispositivo</h2>
            <p>La app guarda en el almacenamiento del propio visor:</p>
            <ul>
              <li>
                <strong>Progreso:</strong> récords por nivel (mejor tiempo,
                mejor puntuación, victorias y partidas sin errores), contadores
                de victorias por modo, cantidad de días con victoria, racha del
                Desafío del día, las fechas (solo el día) de tu última victoria
                y de tu último Desafío del día, tu jardín de bonsáis (especie,
                crecimiento, flores, bolsitas guardadas, Colección y las fechas
                de inicio y de finalización de cada árbol) y un número aleatorio
                que genera tus bonsáis.
              </li>
              <li>
                <strong>Partida en curso:</strong> el puzle, los números y notas
                que colocaste, el tiempo, los errores y las pistas usadas, para
                que continúes donde lo dejaste.
              </li>
              <li>
                <strong>Preferencias:</strong> idioma, música y sonido activados
                o desactivados, mano con la que juegas (derecha o izquierda),
                tema del tablero, espacio (realidad mixta o Loft) y tamaño del
                tablero.
              </li>
            </ul>
            <p>
              Estos datos no te identifican, la app no los saca del dispositivo
              y nunca llegan a nosotros. En el dispositivo, se borran cuando
              desinstalas la app o borras sus datos en la configuración del
              visor.
            </p>
            <p>
              <strong>Copia de seguridad en la nube:</strong> si la copia de
              seguridad en la nube está activada en tu cuenta Meta, el sistema
              del visor guarda una copia cifrada de estos datos en los
              servidores de Meta, para que puedas recuperarlos al reinstalar la
              app o cambiar de visor. Nosotros no tenemos acceso a esa copia.
              Puedes desactivar la copia de seguridad en la configuración del
              visor y borrar las copias en la página de copias de seguridad de
              tu cuenta Meta.
            </p>

            <h2>4. Verificación de compra a través de la plataforma Meta</h2>
            <p>
              Kyu Sudoku se distribuye a través de la Meta Horizon Store. Al
              abrirse, la app le pregunta a la plataforma Meta si tu cuenta
              tiene derecho a usar la app. Quien responde es el sistema del
              visor, a partir de tu cuenta Meta. La verificación también
              funciona sin internet.
            </p>
            <p>
              La app solo recibe la respuesta ("tiene derecho" o "no tiene"). No
              recibe el identificador de tu cuenta, tu nombre ni tus datos de
              pago. Si Meta informa que la compra no existe, la app muestra un
              aviso y se cierra.
            </p>
            <p>
              La compra, la instalación y el uso de apps en la tienda y en el
              visor los gestiona Meta según sus propias políticas:{" "}
              <a
                href="https://www.meta.com/legal/privacy-policy/"
                rel="noopener"
              >
                Política de privacidad complementaria de Meta Platforms
                Technologies
              </a>
              .
            </p>

            <h2>5. Sensores y realidad mixta</h2>
            <ul>
              <li>
                <strong>Passthrough (realidad mixta):</strong> la imagen de tu
                entorno la compone el sistema del visor. La app{" "}
                <strong>no tiene acceso</strong> a las imágenes de las cámaras y
                no graba, no guarda ni envía imágenes de tu entorno.
              </li>
              <li>
                <strong>Manos, controles y cabeza:</strong> la posición de tus
                manos, de los controles y de la cabeza se usa en tiempo real
                para que toques el tablero, los botones y la bandeja, y para
                colocar el tablero y el Loft frente a ti. La app no guarda ni
                envía estos datos.
              </li>
              <li>
                <strong>Lo que la app no usa:</strong> micrófono, acceso a las
                cámaras, ubicación, mapeo de la sala o de los muebles, anclas
                espaciales, seguimiento de ojos, rostro o cuerpo.
              </li>
            </ul>

            <h2>6. Para qué usamos los datos y con qué base legal</h2>
            <div className="table-scroll">
              <table>
                <thead>
                  <tr>
                    <th>Finalidad</th>
                    <th>Datos</th>
                    <th>Base legal (RGPD / LGPD)</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>Hacer funcionar el juego y recordar tu progreso</td>
                    <td>
                      datos locales (sección 3), sensores en tiempo real
                      (sección 5)
                    </td>
                    <td>
                      ejecución del contrato de uso de la app (RGPD art.
                      6(1)(b); LGPD art. 7, V)
                    </td>
                  </tr>
                  <tr>
                    <td>Confirmar la compra de la app</td>
                    <td>
                      la respuesta de la plataforma Meta sobre tu cuenta
                      (sección 4)
                    </td>
                    <td>
                      ejecución del contrato e interés legítimo en proteger la
                      app contra copias no autorizadas (RGPD art. 6(1)(b) y (f);
                      LGPD art. 7, V y IX)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p>
              No usamos tus datos para publicidad, para crear perfiles de
              comportamiento ni para decisiones automatizadas que te afecten.
            </p>

            <h2>7. Compartir datos</h2>
            <ul>
              <li>
                <strong>Meta:</strong> opera la tienda, la verificación de
                compra (sección 4) y, si la mantienes activada, la copia de
                seguridad en la nube del visor (sección 3).
              </li>
              <li>
                <strong>Autoridades:</strong> cuando la ley lo exija.
              </li>
            </ul>
            <p>
              No vendemos, no alquilamos ni intercambiamos datos personales. La
              app no envía datos de juego a nadie, ni siquiera a nosotros.
            </p>
            <p>
              <strong>Transferencias internacionales:</strong> la verificación
              de compra la realiza Meta, que puede tratar los datos de tu cuenta
              fuera de Brasil y fuera del Espacio Económico Europeo, con las
              garantías descritas en la política de Meta.
            </p>

            <h2>8. Por cuánto tiempo</h2>
            <ul>
              <li>
                <strong>Datos en el dispositivo:</strong> hasta que desinstales
                la app o borres sus datos.
              </li>
              <li>
                <strong>Copias de seguridad en la nube:</strong> se quedan en tu
                cuenta Meta hasta que las borres, según los plazos de la
                política de Meta. Nosotros no las recibimos.
              </li>
              <li>
                <strong>Datos de tu cuenta Meta:</strong> los conserva Meta,
                según los plazos de su política. Nosotros no los recibimos.
              </li>
            </ul>

            <h2>9. Menores</h2>
            <p>
              En la tienda, Kyu Sudoku está indicado para{" "}
              <strong>adolescentes y adultos (13 años o más)</strong>. El
              contenido no tiene nada inapropiado, pero el juego no está
              dirigido a niños y no pide ningún dato a quien juega. El acceso de
              niños y preadolescentes al visor y a la tienda sigue las reglas y
              los controles parentales de las cuentas Meta. Si eres responsable
              de un menor y crees que sus datos se trataron de forma indebida,
              escríbenos al contacto de la sección 1.
            </p>

            <h2>10. Tus derechos</h2>
            <p>
              <strong>Según el RGPD (UE/EEE)</strong>, puedes solicitar acceso,
              rectificación, supresión, limitación del tratamiento y
              portabilidad de los datos, y oponerte al tratamiento. También
              puedes presentar una reclamación ante la autoridad de protección
              de datos de tu país.
            </p>
            <p>
              <strong>Según la LGPD (Brasil)</strong>, puedes solicitar:
              confirmación de que tratamos tus datos; acceso; corrección;
              anonimización, bloqueo o eliminación de datos innecesarios o
              tratados de forma indebida; portabilidad; información sobre con
              quién los compartimos; eliminación de datos tratados con base en
              el consentimiento y revocación del consentimiento; y revisión de
              decisiones automatizadas. También puedes presentar una reclamación
              ante la Autoridad Nacional de Protección de Datos de Brasil
              (ANPD).
            </p>
            <p>
              <strong>Cómo ejercerlos:</strong>
            </p>
            <ul>
              <li>
                <strong>Datos en el dispositivo:</strong> están bajo tu control.
                Para borrarlos, desinstala la app o borra sus datos en la
                configuración del visor.
              </li>
              <li>
                <strong>Copia de seguridad en la nube:</strong> desactívala en
                la configuración del visor y borra las copias en la página de
                copias de seguridad de tu cuenta Meta.
              </li>
              <li>
                <strong>Datos de tu cuenta Meta:</strong> usa las herramientas
                de privacidad de Meta, indicadas en su política.
              </li>
              <li>
                <strong>Con nosotros:</strong> escribe a{" "}
                <a href="mailto:contato@melted.studio">contato@melted.studio</a>
                . Como no recibimos datos de la app, la respuesta normalmente lo
                confirma y te indica el camino correcto. Respondemos en un plazo
                de 15 días.
              </li>
            </ul>

            <h2>11. Seguridad</h2>
            <p>
              La app no tiene servidor propio y no transmite tus datos. Los
              datos de juego se quedan en el almacenamiento del visor, protegido
              por el sistema.
            </p>

            <h2>12. Cambios en esta política</h2>
            <p>
              Si esta política cambia (por ejemplo, si una función nueva trata
              otros datos), publicaremos la nueva versión en esta misma
              dirección, con la fecha actualizada, <strong>antes</strong> de la
              versión de la app que traiga el cambio. Los cambios importantes
              también se anunciarán en la página de la app en la tienda.
            </p>

            <h2>13. Contacto</h2>
            <p>
              Melted Studio: Melted Studio de Inovação e Tecnologia Ltda.
              <br />
              Correo:{" "}
              <a href="mailto:contato@melted.studio">contato@melted.studio</a>
              <br />
              Dirección: SHN Quadra 2, Bloco F, Edifício Executive Office Tower,
              sala 625, Plano Piloto, Brasília/DF, CEP 70.702-060, Brasil
            </p>
          </article>
        </div>
      </main>

      <footer>
        <div className="wrap">
          <span data-i18n="footer.made">
            Made with care by Melted Studio, in Brazil.
          </span>
          <span>
            <a href="/kyusudoku">Kyu Sudoku</a>·
            <span data-i18n="footer.contact">Contact</span>:
            <a href="mailto:contato@melted.studio">contato@melted.studio</a>
          </span>
          <p className="tm" data-i18n="footer.tm">
            Meta, Meta Quest and Meta Horizon are trademarks of Meta Platforms,
            Inc. This site is not affiliated with Meta.
          </p>
        </div>
      </footer>
    </>
  );
}
Page.presentation = {
  title: "Privacy policy · Kyu Sudoku",
  description: "Privacy policy of Kyu Sudoku, by Melted Studio.",
  styles: ["/kyusudoku/assets/css/site.css"],
  scripts: ["/kyusudoku/assets/js/site.js"],
  game: true,
};
