import { portfolioPageProps } from "../server/portfolio.mjs";
export async function getServerSideProps(){ return portfolioPageProps(); }
import { ProjectCards } from "../components/Project";
import { SectionLabel, ActionLink } from "../components/Brand";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
import IntroOutline from "../components/IntroOutline";
import IntroPanel from "../components/IntroPanel";
import ContactForm from "../components/ContactForm";
import ServiceTicker from "../components/ServiceTicker";
export default function Page({projects}) {
  return (
    <>
      <IntroOutline />
      <IntroPanel />
      <div
        className="cur"
        id="cur"
        style={{ transform: "translate(1308px,336px) translate(-50%,-50%)" }}
      />
      <div id="cur-ring" />
      <div id="scroll-prog" />
      <SiteHeader
        links={[
          ["Sobre", "#sobre"],
          ["Serviços", "#servicos"],
          ["Processo", "#processo"],
          ["Projetos", "/projetos"],
          ["Contato", "#contato"],
        ]}
        cta="Solicitar proposta"
        href="https://wa.me/5598988118091"
      />
      <section className="hero" id="hero">
        <div className="hero-visual">
          <img
            src="/assets/miniverso/quest-2-1536.webp"
            srcSet={
              "/assets/miniverso/quest-2-768.webp 768w, /assets/miniverso/quest-2-1536.webp 1536w"
            }
            sizes="(max-width: 960px) 100vw, 68vw"
            width="1536"
            height="1024"
            fetchPriority="high"
            alt="Homem de jaqueta de couro ajustando um Meta Quest 2 branco"
            draggable="false"
          />
        </div>
        <div className="hero-inner">
          <div className="hero-row1">
            <div
              className="hero-tag"
              id="heroTag"
              style={{ opacity: "1", transform: "translateY(0)" }}
            >
              Imersão · Tecnologia
            </div>
          </div>
          <h1
            className="hero-h1"
            id="heroH1"
            aria-label="Realidade virtual para empresas"
          >
            Realidade
            <br />
            <span className="g">virtual</span> para
            <br />
            empresas.
          </h1>
          <div
            className="hero-foot"
            id="heroFoot"
            style={{ opacity: "1", transform: "translateY(0)" }}
          >
            <div className="hero-scroll">
              Role para baixo <span className="hero-scroll-arrow">↓</span>
            </div>
          </div>
        </div>
      </section>
      <div className="about-pin" id="aboutPin">
        <section className="about" id="sobre">
          <div className="about-actions rv in">
            <div className="about-hint">
              [ <em>interativo</em> ] — ative a câmera e use as mãos
            </div>
            <button className="about-act" id="aboutActCam">
              <span />
              Ativar Câmera
            </button>
          </div>
          <div className="container about-c">
            <div className="about-grid">
              <div>
                <SectionLabel className="slabel rv in">
                  [ 01 ] Sobre
                </SectionLabel>
                <h2 className="rv in">
                  Construindo e <em>reconstruindo</em> a realidade.
                </h2>
                <p className="about-lead rv in">
                  Estúdio de realidade virtual para empresas. Especialistas no
                  desenvolvimento de ativações imersivas, Realidade Aumentada
                  (AR), Realidade Virtual (VR), sistemas para telas interativas
                  e websites. Transformamos a sua ideia em um projeto 100%
                  personalizado.
                </p>
                <div className="pillars">
                  <div className="pillar rv in">
                    <div className="plabel">P/01 · Colaboração</div>
                    <h3>
                      Tecnologia é <em>ponte</em>, não muro.
                    </h3>
                    <p>
                      Trabalhamos lado a lado com você. Cada decisão, protótipo
                      e teste compartilhados. A melhor ideia nunca nasce
                      sozinha.
                    </p>
                  </div>
                  <div className="pillar rv in">
                    <div className="plabel">P/02 · Segurança</div>
                    <h3>
                      Da primeira conversa ao <em>lançamento</em>.
                    </h3>
                    <p>
                      Cada decisão é compartilhada, cada prazo respeitado. Você
                      nunca fica no escuro sobre o que está sendo construído.
                    </p>
                  </div>
                </div>
              </div>
              <div className="about-img rv in" id="about-particles">
                <button id="hand-btn" className="hand-btn">
                  <div className="hb-main">ATIVE A CÂMERA</div>
                  <div className="hb-sub">use as mãos para interagir</div>
                </button>
                <video
                  id="hand-video"
                  playsInline
                  muted
                  style={{ display: "none" }}
                />
              </div>
            </div>
          </div>
          <div className="about-scroll-hint">
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M12 5v14M5 12l7 7 7-7" />
            </svg>
            role para baixo
          </div>
        </section>
      </div>
      <section className="services" id="servicos">
        <div className="container">
          <div className="svc-head">
            <div>
              <SectionLabel className="slabel rv in">
                [ 02 ] Serviços
              </SectionLabel>
              <h2 className="rv in">
                Soluções para
                <br />
                <em>ativar sua marca</em>.
              </h2>
            </div>
          </div>
          <div className="svc-list">
            <div className="svc rv in">
              <div className="svc-n">/01</div>
              <h3>Realidade Aumentada</h3>
              <div className="svc-desc">
                Adicionamos camadas digitais ao mundo físico através da câmera
                do celular. Transformamos embalagens, vitrines e materiais
                impressos em pontos de contato interativos, sem que o usuário
                precise baixar nenhum aplicativo.
              </div>
              <div className="svc-arr">
                <svg viewBox="0 0 24 24">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </div>
            </div>
            <a
              className="svc rv in"
              href="/realidade-virtual"
              aria-label="Realidade Virtual"
            >
              <div className="svc-n">/02</div>
              <h3>Realidade Virtual</h3>
              <div className="svc-desc">
                Imersão total para reter a atenção do seu público. Construímos
                ambientes, games, simulações e treinamentos para óculos VR,
                transportando o usuário para dentro de um cenário totalmente 3D.
              </div>
              <div className="svc-arr">
                <svg viewBox="0 0 24 24">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </div>
            </a>
            <div className="svc rv in">
              <div className="svc-n">/03</div>
              <h3>Vídeos com IA</h3>
              <div className="svc-desc" style={{ textWrap: "pretty" }}>
                Vídeos produzidos com inteligência artificial para campanhas,
                lançamentos e redes sociais, com a identidade visual da sua
                marca, do roteiro à entrega.
              </div>
              <div className="svc-arr">
                <svg viewBox="0 0 24 24">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </div>
            </div>
            <div className="svc rv in">
              <div className="svc-n">/04</div>
              <h3>Telas Interativas</h3>
              <div className="svc-desc">
                Engajamento direto para o seu espaço físico. Desenvolvemos
                softwares para totens e telas touch, criando desde catálogos
                digitais até jogos exclusivos para captar a atenção do público
                em eventos e pontos de venda.
              </div>
              <div className="svc-arr">
                <svg viewBox="0 0 24 24">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </div>
            </div>
            <div className="svc rv in">
              <div className="svc-n">/05</div>
              <h3>Locação de óculos VR</h3>
              <div className="svc-desc" style={{ textWrap: "pretty" }}>
                Óculos Meta Quest 3 para eventos, feiras e treinamentos.
                Se precisar, um técnico da Miniverso no local e uma experiência
                criada sob medida para rodar nos óculos.
              </div>
              <div className="svc-arr">
                <svg viewBox="0 0 24 24">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </div>
            </div>
          </div>
          <div className="svc-cta">
            <ActionLink
              className="btn rv in"
              href={
                "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Vi%20os%20servi%C3%A7os%20no%20site%20da%20Miniverso%20e%20gostaria%20de%20uma%20proposta."
              }
              target="_blank"
              rel="noopener"
              data-track-location="servicos"
            >
              Pedir proposta pelo WhatsApp{" "}
            </ActionLink>
          </div>
        </div>
      </section>
      <div className="process-pin" id="processoPin">
        <section className="process" id="processo">
          <div className="container">
            <SectionLabel className="slabel rv in">
              [ 03 ] Processo
            </SectionLabel>
            <h2 className="rv in">
              Do briefing
              <br />
              ao lançamento. <em>Três etapas.</em>
            </h2>
            <div className="tl-wrap rv in" id="processoTl">
              <div className="tl-nodes">
                <div className="tl-step tl-a">
                  <div className="tl-body">
                    <div className="tl-free">Por nossa conta</div>
                    <div className="tl-t">Ideação &amp; Planejamento</div>
                    <p className="tl-d">
                      Entendemos o seu negócio, o seu público e o que você quer
                      alcançar. Você recebe uma proposta clara e detalhada antes
                      de qualquer compromisso.
                    </p>
                  </div>
                  <div className="tl-dot">
                    <span>01</span>
                  </div>
                  <div className="tl-sp" />
                  <span className="tl-conn" aria-hidden="true">
                    <span className="tl-conn-fill" />
                  </span>
                </div>
                <div className="tl-step tl-b">
                  <div className="tl-sp" />
                  <div className="tl-dot">
                    <span>02</span>
                  </div>
                  <div className="tl-body">
                    <div className="tl-t">Criação &amp; Desenvolvimento</div>
                    <p className="tl-d">
                      Criamos a experiência do zero: visual, interação e
                      tecnologia. Você acompanha cada etapa com relatórios
                      semanais e aprova antes de avançar.
                    </p>
                  </div>
                  <span className="tl-conn" aria-hidden="true">
                    <span className="tl-conn-fill" />
                  </span>
                </div>
                <div className="tl-step tl-a">
                  <div className="tl-body">
                    <div className="tl-t">Lançamento &amp; Suporte</div>
                    <p className="tl-d">
                      Instalamos tudo no local, testamos ao vivo e ficamos do
                      seu lado após o lançamento. Suporte contínuo enquanto o
                      projeto estiver no ar.
                    </p>
                  </div>
                  <div className="tl-dot">
                    <span>03</span>
                  </div>
                  <div className="tl-sp" />
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
      <section className="numbers" id="numeros">
        <div className="container">
          <SectionLabel className="slabel rv in">[ 04 ] Projetos</SectionLabel>
          <div className="proj-reel">
            <div className="proj-reel-track">
              <ProjectCards projects={projects} />
            </div>
          </div>

          <div className="proj-cta rv in">
            <ActionLink className="btn" href="/projetos">
              Ver portfólio{" "}
            </ActionLink>
          </div>
        </div>
      </section>
      <section className="cta" id="contato">
        <div className="container">
          <div className="sm rv in">Próximo movimento</div>
          <h2 className="rv in">
            E aí, vamos
            <br />
            <em>criar</em>
            <br />
            juntos?
          </h2>
          <ActionLink
            className="btn cta-btn rv in"
            href="https://wa.me/5598988118091"
            target="_blank"
            rel="noopener"
          >
            Chamar no WhatsApp{" "}
          </ActionLink>
        </div>
      </section>
      <section className="form-sec" id="formulario">
        <canvas id="rippleCanvas" width="1311" height="1107" />
        <div className="form-inner container">
          <div className="form-left">
            <SectionLabel className="slabel rv in">[ 05 ] Contato</SectionLabel>
            <h2 className="form-h2 rv in">
              Tem uma <em>ideia</em>
              <br />
              que não sai
              <br />
              da cabeça?
            </h2>
            <p className="form-sub rv in">
              A gente transforma isso em experiência.
              <br />A primeira conversa é por nossa conta.
            </p>
          </div>
          <ContactForm
            formId="home"
            question="O que você precisa?"
            prompt="Me conta sobre o projeto"
            options={[
              ["ar", "Realidade Aumentada"],
              ["vr", "Realidade Virtual"],
              ["video-ia", "Vídeos com IA"],
              ["tela", "Tela Interativa"],
              ["loc", "Locação"],
              ["nao", "Ainda não sei"],
            ]}
          />
        </div>
      </section>
      <SiteFooter
        links={[
          ["Sobre", "#sobre"],
          ["Serviços", "#servicos"],
          ["Processo", "#processo"],
          ["Projetos", "/projetos"],
        ]}
        heading="Navegação"
      />
      <ServiceTicker />
    </>
  );
}
Page.presentation = {
  title: "Miniverso | Realidade virtual para empresas",
  description:
    "Realidade virtual para treinar equipes, apresentar produtos e criar ativações de marca em feiras e eventos.",
  styles: [
    "/styles/landing-base.css",
    "/styles/index.css",
    "/styles/index-2.css",
    "/styles/index-3.css",
    "/styles/index-4.css",
    "/assets/miniverso/marca.css",
    "/styles/surfaces.css",
  ],
  scripts: [
    "/assets/inicio.js",
    "/vendor/anime.min.js",
    ["/vendor/three.min.js", 961],
    ["/vendor/hands.js", 961],
    ["/vendor/camera_utils.js", 961],
    "/interactions/intro.js",
    "/interactions/landing.js",
    "/interactions/scroll-feedback.js",
    ["/assets/oculus_quest_3/positions.js", 961],
    "/interactions/hand-particles.js",
  ],
  game: false,
};
