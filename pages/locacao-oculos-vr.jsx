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
          "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Gostaria%20de%20consultar%20a%20loca%C3%A7%C3%A3o%20de%20%C3%B3culos%20VR%20da%20Miniverso%20para%20um%20evento."
        }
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
              Locação · Óculos VR
            </div>
          </div>
          <h1
            className="hero-h1"
            id="heroH1"
            aria-label="Locação de Óculos VR para Eventos e Ativações"
          >
            {" "}
            <span style={{ whiteSpace: "nowrap" }}>Locação</span>{" "}
            <span style={{ whiteSpace: "nowrap" }}>de</span>
            <br />{" "}
            <span className="g">
              <span style={{ whiteSpace: "nowrap" }}>óculos</span>{" "}
              <span style={{ whiteSpace: "nowrap" }}>VR</span>
            </span>
            <br /> <span style={{ whiteSpace: "nowrap" }}>para</span>{" "}
            <span style={{ whiteSpace: "nowrap" }}>eventos</span>
            <br />{" "}
            <span className="g">
              <span style={{ whiteSpace: "nowrap" }}>e</span>{" "}
              <span style={{ whiteSpace: "nowrap" }}>ativações.</span>
            </span>
          </h1>
          <p className="hero-lead">
            Óculos Meta Quest 3 para feiras, eventos corporativos, ativações e
            treinamentos.
          </p>
          <div className="hero-actions">
            <ActionLink className="btn" href="#formulario">
              Consultar disponibilidade{" "}
            </ActionLink>
            <ActionLink
              className="btn btn-ghost"
              href={
                "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Gostaria%20de%20consultar%20a%20loca%C3%A7%C3%A3o%20de%20%C3%B3culos%20VR%20da%20Miniverso%20para%20um%20evento."
              }
              target="_blank"
              rel="noopener"
              data-track-location="hero"
            >
              Falar com a Miniverso{" "}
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
                  Equipamento
                  <br />
                  <em>
                    de primeira <br className="dk" />
                    linha
                  </em>
                  .
                </h2>
                <p className="about-lead rv in">
                  Óculos Meta Quest 3 com acessórios BoboVR S3 Pro: você
                  contrata só os equipamentos ou soma operação e
                  desenvolvimento, de acordo com o evento.
                </p>
                <div className="pillars">
                  <div className="pillar rv in">
                    <div className="plabel">P/01 · Standalone</div>
                    <h3>
                      Sem fios, <em>sem computador</em>.
                    </h3>
                    <p>
                      Os óculos funcionam sozinhos: a montagem é simples em
                      qualquer estande, sem cabos atravessando o espaço.
                    </p>
                  </div>
                  <div className="pillar rv in">
                    <div className="plabel">P/02 · Conforto</div>
                    <h3>
                      Ajuste <em>para uso contínuo</em>.
                    </h3>
                    <p>
                      O acessório BoboVR S3 Pro melhora o encaixe e o equilíbrio
                      dos óculos na cabeça, para sessões seguidas ao longo do
                      evento.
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
                Três formas
                <br />
                de <em>contratar</em>.
              </h2>
            </div>
          </div>
          <div className="svc-list">
            <a className="svc rv in" href="#formulario">
              <div className="svc-n">/01</div>
              <h3>Locação</h3>
              <div className="svc-desc">
                Só os óculos: Meta Quest 3 com acessório BoboVR S3 Pro,
                preparados para o evento. A sua equipe conduz as sessões.
              </div>
              <div className="svc-arr">
                <svg viewBox="0 0 24 24">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </div>
            </a>
            <a className="svc rv in" href="#formulario">
              <div className="svc-n">/02</div>
              <h3>Operação</h3>
              <div className="svc-desc">
                Opcional: um técnico da Miniverso no local para configurar os
                equipamentos, orientar o público e acompanhar as sessões durante
                o evento.
              </div>
              <div className="svc-arr">
                <svg viewBox="0 0 24 24">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </div>
            </a>
            <a className="svc rv in" href="/realidade-virtual">
              <div className="svc-n">/03</div>
              <h3>Desenvolvimento</h3>
              <div className="svc-desc">
                Opcional: a Miniverso cria a experiência que vai rodar nos
                óculos, como o game de arco e flecha da Midea ou o treinamento
                forense da Academia TechBiz.
              </div>
              <div className="svc-arr">
                <svg viewBox="0 0 24 24">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </div>
            </a>
          </div>
          <div className="proj-cta svc-cta rv in">
            <ActionLink className="btn btn-ghost" href="#formulario">
              Consultar disponibilidade{" "}
            </ActionLink>
          </div>
        </div>
      </section>
      <section className="numbers" id="numeros">
        <div className="container">
          <SectionLabel className="slabel rv in">
            [ 03 ] Aplicações
          </SectionLabel>
          <h2 className="rv in">
            Para que tipo
            <br />
            <em>de evento?</em>
          </h2>
          <div className="stats">
            <div className="stat rv in">
              <div className="stat-v">01</div>
              <div className="stat-lbl">Eventos e feiras</div>
              <div className="stat-desc">
                Estandes em feiras e congressos, convenções de vendas e eventos
                internos de empresa.
              </div>
            </div>
            <div className="stat rv in">
              <div className="stat-v">02</div>
              <div className="stat-lbl">Ativações e demonstrações</div>
              <div className="stat-desc">
                Ativações de marca, lançamentos e demonstrações em que o público
                precisa experimentar, não só ver.
              </div>
            </div>
            <div className="stat rv in">
              <div className="stat-v">03</div>
              <div className="stat-lbl">Treinamentos e imóveis</div>
              <div className="stat-desc">
                Treinamentos práticos, simulações, entretenimento e apresentação
                de imóveis na planta.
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
                "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Gostaria%20de%20consultar%20a%20loca%C3%A7%C3%A3o%20de%20%C3%B3culos%20VR%20da%20Miniverso%20para%20um%20evento."
              }
              target="_blank"
              rel="noopener"
              data-track-location="projects"
            >
              Falar com a Miniverso{" "}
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
              Da consulta
              <br />
              ao evento. <em>Três etapas.</em>
            </h2>
            <div className="tl-wrap rv in" id="processoTl">
              <div className="tl-nodes">
                <div className="tl-step tl-a">
                  <div className="tl-body">
                    <div className="tl-free">Por nossa conta</div>
                    <div className="tl-t">Consulta</div>
                    <p className="tl-d">
                      Você informa a data, o local e o público do evento, e
                      confirmamos a disponibilidade dos equipamentos.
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
                    <div className="tl-t">Proposta</div>
                    <p className="tl-d">
                      Você escolhe o formato (só locação, locação com operação
                      ou com experiência sob medida) e recebe a proposta antes
                      de qualquer compromisso.
                    </p>
                  </div>
                  <span className="tl-conn" aria-hidden="true">
                    <span className="tl-conn-fill" />
                  </span>
                </div>
                <div className="tl-step tl-a">
                  <div className="tl-body">
                    <div className="tl-t">Evento</div>
                    <p className="tl-d">
                      Os óculos são preparados para o seu evento. Com a operação
                      contratada, um técnico da Miniverso acompanha do começo ao
                      fim.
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
            Precisa de
            <br />
            <em>óculos VR</em>
            <br />
            no evento?
          </h2>
          <ActionLink
            className="btn cta-btn rv in"
            href={
              "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Gostaria%20de%20consultar%20a%20loca%C3%A7%C3%A3o%20de%20%C3%B3culos%20VR%20da%20Miniverso%20para%20um%20evento."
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
              Quando é<br />o{" "}
              <em>
                seu
                <br />
                evento
              </em>
              ?
            </h2>
            <p className="form-sub rv in">
              Conte a data, a cidade e quantas pessoas devem usar os óculos.
              <br />A gente confirma a disponibilidade e responde com a
              proposta.
            </p>
          </div>
          <ContactForm
            phone
            formId="locacao_oculos_vr"
            question="O que você precisa?"
            prompt="Conte sobre o evento"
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
          "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Gostaria%20de%20consultar%20a%20loca%C3%A7%C3%A3o%20de%20%C3%B3culos%20VR%20da%20Miniverso%20para%20um%20evento."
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
  title: "Locação de Óculos VR para Eventos | Miniverso",
  description:
    "Locação de óculos de realidade virtual Meta Quest 3 para eventos, feiras e treinamentos, com operação e experiências sob medida opcionais. Consulte a Miniverso.",
  styles: [
    "/styles/landing-base.css",
    "/styles/realidade-virtual.css",
    "/styles/locacao-oculos-vr.css",
    "/styles/locacao-oculos-vr-2.css",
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
