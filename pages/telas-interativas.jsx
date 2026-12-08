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
          "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Vi%20a%20p%C3%A1gina%20de%20Telas%20Interativas%20da%20Miniverso%20e%20gostaria%20de%20saber%20mais."
        }
      />
      <section className="hero" id="hero">
        <div className="hero-visual">
          <img
            src="/assets/hero-telas-interativas.webp"
            alt={
              "Totem com tela interativa da Miniverso em uma paisagem 3D verde"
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
              Telas Interativas · Eventos
            </div>
          </div>
          <h1
            className="hero-h1"
            id="heroH1"
            aria-label="Telas Interativas para Eventos e Empresas"
          >
            {" "}
            <span style={{ whiteSpace: "nowrap" }}>Telas</span>
            <br />{" "}
            <span className="g">
              <span style={{ whiteSpace: "nowrap" }}>interativas</span>
            </span>
            <br /> <span style={{ whiteSpace: "nowrap" }}>para</span>{" "}
            <span style={{ whiteSpace: "nowrap" }}>eventos</span>
            <br />{" "}
            <span className="g">
              <span style={{ whiteSpace: "nowrap" }}>e</span>{" "}
              <span style={{ whiteSpace: "nowrap" }}>empresas.</span>
            </span>
          </h1>
          <p className="hero-lead">
            Jogos, catálogos 3D e provadores virtuais para o seu estande,
            showroom ou exposição.
          </p>
          <div className="hero-actions">
            <ActionLink
              className="btn"
              href={
                "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Vi%20a%20p%C3%A1gina%20de%20Telas%20Interativas%20da%20Miniverso%20e%20gostaria%20de%20saber%20mais."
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
                  Uma tela
                  <br />
                  parada é<br />
                  <em>só uma tela</em>.
                </h2>
                <p className="about-lead rv in">
                  O que faz alguém parar na frente dela é o que roda ali: um
                  jogo, um produto que dá para girar com o dedo, um provador que
                  reconhece o corpo. É isso que a Miniverso desenvolve:
                  conteúdo, interface e software.
                </p>
                <div className="pillars">
                  <div className="pillar rv in">
                    <div className="plabel">P/01 · Conteúdo</div>
                    <h3>
                      Pensado <em>para o seu espaço</em>.
                    </h3>
                    <p>
                      Antes da tela, entendemos quem passa pelo espaço, quanto
                      tempo fica e o que precisa sair sabendo. O conteúdo nasce
                      daí.
                    </p>
                  </div>
                  <div className="pillar rv in">
                    <div className="plabel">P/02 · Interação</div>
                    <h3>
                      Toque, câmera <em>e movimento</em>.
                    </h3>
                    <p>
                      Interfaces touch e experiências com câmera e rastreamento
                      corporal, escolhidas de acordo com o espaço e o público.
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
                Seis usos
                <br />
                para{" "}
                <em>
                  telas
                  <br />
                  interativas
                </em>
                .
              </h2>
            </div>
          </div>
          <div className="svc-list">
            <div className="svc rv in">
              <div className="svc-n">/01</div>
              <h3>Eventos e feiras</h3>
              <div className="svc-desc">
                Totens e telas para estandes e convenções.
              </div>
            </div>
            <div className="svc rv in">
              <div className="svc-n">/02</div>
              <h3>Jogos interativos</h3>
              <div className="svc-desc">
                Games com a identidade da marca, ranking e partidas rápidas.
              </div>
            </div>
            <a className="svc rv in" href="#formulario">
              <div className="svc-n">/03</div>
              <h3>Catálogos digitais</h3>
              <div className="svc-desc">
                Catálogos e configuradores em que o cliente escolhe, personaliza
                e vê o produto em 3D na hora, para showrooms e pontos de venda.
              </div>
              <div className="svc-arr">
                <svg viewBox="0 0 24 24">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </div>
            </a>
            <div className="svc rv in">
              <div className="svc-n">/04</div>
              <h3>Provador virtual</h3>
              <div className="svc-desc">
                A câmera reconhece o corpo e a pessoa experimenta roupas
                digitais em tempo real, na tela.
              </div>
            </div>
            <a className="svc rv in" href="#formulario">
              <div className="svc-n">/05</div>
              <h3>Exposições</h3>
              <div className="svc-desc">
                Em museus, exposições e espaços corporativos, o visitante navega
                pelo conteúdo no próprio ritmo: toca, amplia e escolhe o que
                quer ver.
              </div>
              <div className="svc-arr">
                <svg viewBox="0 0 24 24">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </div>
            </a>
            <a className="svc rv in" href="#formulario">
              <div className="svc-n">/06</div>
              <h3>Projetos especiais</h3>
              <div className="svc-desc">
                Câmera, sensores, rastreamento de movimento, integração com o
                celular do visitante: se a ideia não cabe nos formatos acima, a
                gente avalia o que é viável e desenvolve.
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
                "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Vi%20a%20p%C3%A1gina%20de%20Telas%20Interativas%20da%20Miniverso%20e%20gostaria%20de%20saber%20mais."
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
            Por que uma tela
            <br />
            <em>interativa?</em>
          </h2>
          <div className="stats">
            <div className="stat rv in">
              <div className="stat-v">01</div>
              <div className="stat-lbl">Atenção no espaço</div>
              <div className="stat-desc">
                Uma tela que responde ao público vira ponto de parada em
                eventos, estandes e espaços de marca.
              </div>
            </div>
            <div className="stat rv in">
              <div className="stat-v">02</div>
              <div className="stat-lbl">Produto sem estoque</div>
              <div className="stat-desc">
                Cores, versões e acabamentos aparecem em 3D na tela, sem
                precisar levar todos os produtos para o estande.
              </div>
            </div>
            <div className="stat rv in">
              <div className="stat-v">03</div>
              <div className="stat-lbl">Conteúdo atualizável</div>
              <div className="stat-desc">
                O conteúdo pode ser ajustado para cada evento ou campanha, sem
                trocar o equipamento.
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
                "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Vi%20a%20p%C3%A1gina%20de%20Telas%20Interativas%20da%20Miniverso%20e%20gostaria%20de%20saber%20mais."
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
                      Entendemos o espaço, o público e o objetivo e propomos a
                      experiência. Você recebe uma proposta clara antes de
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
                    <div className="tl-t">Desenvolvimento</div>
                    <p className="tl-d">
                      Conteúdo, interface e software criados e testados no
                      equipamento. Você acompanha cada etapa e aprova antes de
                      avançar.
                    </p>
                  </div>
                  <span className="tl-conn" aria-hidden="true">
                    <span className="tl-conn-fill" />
                  </span>
                </div>
                <div className="tl-step tl-a">
                  <div className="tl-body">
                    <div className="tl-t">Instalação &amp; Suporte</div>
                    <p className="tl-d">
                      Instalamos e testamos no local e acompanhamos o
                      funcionamento enquanto a experiência estiver em uso.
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
              "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Vi%20a%20p%C3%A1gina%20de%20Telas%20Interativas%20da%20Miniverso%20e%20gostaria%20de%20saber%20mais."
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
              Conte qual é o espaço e o objetivo, e a gente propõe a
              experiência.
              <br />A primeira conversa é por nossa conta.
            </p>
          </div>
          <ContactForm
            phone
            formId="telas_interativas"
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
          "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Vi%20a%20p%C3%A1gina%20de%20Telas%20Interativas%20da%20Miniverso%20e%20gostaria%20de%20saber%20mais."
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
  title: "Telas Interativas para Eventos e Empresas | Miniverso",
  description:
    "Telas e totens interativos para eventos, feiras, exposições e espaços corporativos: jogos, catálogos 3D e experiências com câmera. Fale com a Miniverso.",
  styles: [
    "/styles/landing-base.css",
    "/styles/realidade-virtual.css",
    "/styles/telas-interativas.css",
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
