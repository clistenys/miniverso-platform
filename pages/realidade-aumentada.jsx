import { portfolioPageProps } from "../server/portfolio.mjs";
export async function getServerSideProps(){ return portfolioPageProps(); }
import { ProjectCards } from "../components/Project";
import { ActionLink, SectionLabel } from "../components/Brand";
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
        cta="Falar com a Miniverso"
        href={
          "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Vi%20a%20p%C3%A1gina%20de%20Realidade%20Aumentada%20da%20Miniverso%20e%20gostaria%20de%20saber%20mais."
        }
      />
      <section className="hero" id="hero">
        <div className="hero-visual">
          <img
            src="/assets/hero-realidade-aumentada.webp"
            alt={
              "Celular exibindo uma experiência em realidade aumentada com cristais 3D saindo da tela"
            }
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
              Realidade Aumentada · Marcas
            </div>
          </div>
          <h1
            className="hero-h1"
            id="heroH1"
            aria-label="Realidade Aumentada para Marcas e Eventos"
          >
            {" "}
            <span style={{ whiteSpace: "nowrap" }}>Realidade</span>
            <br />{" "}
            <span className="g">
              <span style={{ whiteSpace: "nowrap" }}>aumentada</span>
            </span>
            <br /> <span style={{ whiteSpace: "nowrap" }}>para</span>{" "}
            <span style={{ whiteSpace: "nowrap" }}>marcas</span>
            <br />{" "}
            <span className="g">
              <span style={{ whiteSpace: "nowrap" }}>e</span>{" "}
              <span style={{ whiteSpace: "nowrap" }}>eventos.</span>
            </span>
          </h1>
          <p className="hero-lead">
            Campanhas, embalagens e eventos em que o público aponta o celular e
            a marca ganha movimento e som.
          </p>
          <div className="hero-actions">
            <ActionLink
              className="btn"
              href={
                "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Vi%20a%20p%C3%A1gina%20de%20Realidade%20Aumentada%20da%20Miniverso%20e%20gostaria%20de%20saber%20mais."
              }
              target="_blank"
              rel="noopener"
              data-track-location="hero"
            >
              Falar com a Miniverso{" "}
            </ActionLink>
            <ActionLink className="btn btn-ghost" href="#formulario">
              Solicitar um projeto{" "}
            </ActionLink>
          </div>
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
                  O efeito é<br />
                  só a parte
                  <br />
                  <em>que aparece</em>.
                </h2>
                <p className="about-lead rv in">
                  Antes de o público apontar o celular, tem conceito, roteiro,
                  modelagem 3D, animação e programação. A Miniverso cuida de
                  todas essas etapas e publica a experiência pronta.
                </p>
                <div className="pillars">
                  <div className="pillar rv in">
                    <div className="plabel">P/01 · WebAR</div>
                    <h3>
                      Direto <em>no navegador</em>.
                    </h3>
                    <p>
                      A experiência abre pela câmera do celular a partir de um
                      QR Code ou link, sem que o público precise baixar um
                      aplicativo.
                    </p>
                  </div>
                  <div className="pillar rv in">
                    <div className="plabel">P/02 · 3D</div>
                    <h3>
                      Modelado <em>do zero</em>.
                    </h3>
                    <p>
                      Personagens, objetos e cenários em 3D criados pela equipe
                      da Miniverso a partir da identidade visual de cada marca.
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
                Seis caminhos
                <br />
                em{" "}
                <em>
                  AR para
                  <br />
                  sua marca
                </em>
                .
              </h2>
            </div>
          </div>
          <div className="svc-list">
            <div className="svc rv in">
              <div className="svc-n">/01</div>
              <h3>Ativações</h3>
              <div className="svc-desc">
                No estande ou no festival, o público aponta o celular e o espaço
                ganha outra camada.
              </div>
            </div>
            <div className="svc rv in">
              <div className="svc-n">/02</div>
              <h3>Campanhas</h3>
              <div className="svc-desc">
                O cartaz, o anúncio ou o QR Code leva a uma experiência em AR
                com a sua marca.
              </div>
            </div>
            <div className="svc rv in">
              <div className="svc-n">/03</div>
              <h3>Impressos</h3>
              <div className="svc-desc">
                Revistas, convites, embalagens e brindes com conteúdo que só
                aparece pela câmera do celular.
              </div>
            </div>
            <div className="svc rv in">
              <div className="svc-n">/04</div>
              <h3>Murais e espaços</h3>
              <div className="svc-desc">
                Murais, fachadas e espaços que se movem quando o público aponta
                a câmera.
              </div>
            </div>
            <div className="svc rv in">
              <div className="svc-n">/05</div>
              <h3>Capacitação de equipes</h3>
              <div className="svc-desc">
                Instruções digitais sobrepostas a equipamentos ajudam
                colaboradores a praticar procedimentos no ambiente de trabalho.
              </div>
            </div>
            <a className="svc rv in" href="#formulario">
              <div className="svc-n">/06</div>
              <h3>Projetos especiais</h3>
              <div className="svc-desc">
                Efeitos de rosto, provadores virtuais, games em AR e conteúdos
                pensados para circular nas redes sociais, como a maquiagem
                digital do Interfashion e o game do Efí Bank.
              </div>
              <div className="svc-arr">
                <svg viewBox="0 0 24 24">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </div>
            </a>
          </div>
          <div className="proj-cta svc-cta rv in">
            <ActionLink
              className="btn btn-ghost"
              href={
                "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Vi%20a%20p%C3%A1gina%20de%20Realidade%20Aumentada%20da%20Miniverso%20e%20gostaria%20de%20saber%20mais."
              }
              target="_blank"
              rel="noopener"
              data-track-location="services"
            >
              Falar sobre o seu projeto{" "}
            </ActionLink>
          </div>
        </div>
      </section>
      <section className="numbers" id="numeros">
        <div className="container">
          <SectionLabel className="slabel rv in">[ 03 ] Impacto</SectionLabel>
          <h2 className="rv in">
            Por que realidade
            <br />
            <em>aumentada?</em>
          </h2>
          <div className="stats">
            <div className="stat rv in">
              <div className="stat-v">01</div>
              <div className="stat-lbl">Vai para as redes</div>
              <div className="stat-desc">
                O público grava a tela, posta e leva a sua marca para quem não
                estava no evento.
              </div>
            </div>
            <div className="stat rv in">
              <div className="stat-v">02</div>
              <div className="stat-lbl">O impresso continua ativo</div>
              <div className="stat-desc">
                O conteúdo da embalagem, do convite ou do mural pode ser
                atualizado a cada campanha, sem reimprimir nada.
              </div>
            </div>
            <div className="stat rv in">
              <div className="stat-v">03</div>
              <div className="stat-lbl">Onde o público estiver</div>
              <div className="stat-desc">
                Basta o celular: a experiência funciona no evento, no ponto de
                venda, na rua ou em casa.
              </div>
            </div>
          </div>
          <SectionLabel className="slabel rv in" style={{ marginTop: "80px" }}>
            [ 04 ] Projetos
          </SectionLabel>
          <div className="proj-reel">
            <div className="proj-reel-track">
              <ProjectCards projects={projects} />
            </div>
          </div>

          <div className="proj-cta rv in">
            <ActionLink className="btn" href="/projetos">
              Ver portfólio{" "}
            </ActionLink>
            <ActionLink
              className="btn btn-ghost"
              href={
                "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Vi%20a%20p%C3%A1gina%20de%20Realidade%20Aumentada%20da%20Miniverso%20e%20gostaria%20de%20saber%20mais."
              }
              target="_blank"
              rel="noopener"
              data-track-location="projects"
            >
              Quero um projeto assim{" "}
            </ActionLink>
          </div>
        </div>
      </section>
      <div className="process-pin" id="processoPin">
        <section className="process" id="processo">
          <div className="container">
            <SectionLabel className="slabel rv in">
              [ 05 ] Processo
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
                    <div className="tl-t">Briefing &amp; Conceito</div>
                    <p className="tl-d">
                      Entendemos o objetivo e propomos o conceito e o formato de
                      AR mais adequados. Você recebe uma proposta clara antes de
                      qualquer compromisso.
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
                      Design, modelos 3D e interação, testados em diferentes
                      celulares. Você acompanha cada etapa e aprova antes de
                      avançar.
                    </p>
                  </div>
                  <span className="tl-conn" aria-hidden="true">
                    <span className="tl-conn-fill" />
                  </span>
                </div>
                <div className="tl-step tl-a">
                  <div className="tl-body">
                    <div className="tl-t">Publicação &amp; Suporte</div>
                    <p className="tl-d">
                      Publicamos a experiência, entregamos os QR Codes e links e
                      acompanhamos o funcionamento durante a campanha.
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
            href={
              "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Vi%20a%20p%C3%A1gina%20de%20Realidade%20Aumentada%20da%20Miniverso%20e%20gostaria%20de%20saber%20mais."
            }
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
            <SectionLabel className="slabel rv in">[ 07 ] Contato</SectionLabel>
            <h2 className="form-h2 rv in">
              Tem uma <em>ideia</em>
              <br />
              que não sai
              <br />
              da cabeça?
            </h2>
            <p className="form-sub rv in">
              Conte o que você quer fazer e a gente propõe o formato de AR.
              <br />A primeira conversa é por nossa conta.
            </p>
          </div>
          <ContactForm
            phone
            formId="realidade_aumentada"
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
          ["Realidade Virtual", "/realidade-virtual"],
          ["Realidade Aumentada", "/realidade-aumentada"],
          ["Telas Interativas", "/telas-interativas"],
          ["Locação de óculos VR", "/locacao-oculos-vr"],
          ["Projetos", "/projetos"],
        ]}
        heading="Soluções"
      />
      <ServiceTicker />
      <a
        className="wa-float"
        id="waFloat"
        href={
          "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Vi%20a%20p%C3%A1gina%20de%20Realidade%20Aumentada%20da%20Miniverso%20e%20gostaria%20de%20saber%20mais."
        }
        target="_blank"
        rel="noopener"
        aria-label="Chamar no WhatsApp"
      >
        <svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path
            d={
              "M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"
            }
          />
          <path
            d={
              "M12 0C5.373 0 0 5.373 0 12c0 2.123.558 4.116 1.532 5.845L0 24l6.335-1.508A11.933 11.933 0 0012 24c6.627 0 12-5.373 12-12S18.627 0 12 0zm0 21.818a9.818 9.818 0 01-5.006-1.368l-.36-.214-3.732.978.995-3.636-.235-.374A9.818 9.818 0 1112 21.818z"
            }
          />
        </svg>
      </a>
    </>
  );
}
Page.presentation = {
  title: "Realidade Aumentada para Empresas e Eventos | Miniverso",
  description:
    "Experiências em realidade aumentada para marcas, empresas e eventos: WebAR, campanhas com QR Code, impressos e ativações sob medida. Fale com a Miniverso.",
  styles: [
    "/styles/landing-base.css",
    "/styles/realidade-virtual.css",
    "/styles/realidade-aumentada.css",
    "/styles/realidade-virtual-5.css",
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
    "/interactions/floating-contact.js",
  ],
  game: false,
};
