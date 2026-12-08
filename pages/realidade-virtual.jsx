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
          ["Aplicações", "#aplicacoes"],
          ["Tipos de projeto", "#tipos"],
          ["Catálogo", "#catalogo"],
          ["Perguntas", "#perguntas"],
          ["Pedir orçamento", "#formulario"],
        ]}
        cta="Falar com a Miniverso"
        href={
          "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Vi%20a%20p%C3%A1gina%20de%20Realidade%20Virtual%20da%20Miniverso%20e%20gostaria%20de%20saber%20mais."
        }
      />
      <section className="lp-hero" id="hero">
        <div className="lp-hero-grid container">
          <div className="lp-cloud-actions">
            <div className="about-hint">
              [ <em>interativo</em> ] — ative a câmera e use as mãos
            </div>
            <button
              className="about-act"
              id="lpCloudCam"
              type="button"
              aria-pressed="false"
            >
              <span />
              Ativar câmera
            </button>
          </div>
          <div className="lp-hero-copy">
            <div className="hero-tag" id="heroTag">
              Realidade virtual para empresas
            </div>
            <h1
              className="hero-h1 lp-h1"
              id="heroH1"
              aria-label="Ninguém passa reto por um estande com VR"
            >
              <span style={{ whiteSpace: "nowrap" }}>Ninguém</span>{" "}
              <span style={{ whiteSpace: "nowrap" }}>passa</span>
              <br /> <span style={{ whiteSpace: "nowrap" }}>reto</span>{" "}
              <span style={{ whiteSpace: "nowrap" }}>por</span>{" "}
              <span style={{ whiteSpace: "nowrap" }}>um</span>
              <br /> <span style={{ whiteSpace: "nowrap" }}>estande</span>{" "}
              <span style={{ whiteSpace: "nowrap" }}>com</span>{" "}
              <span className="g">
                <span style={{ whiteSpace: "nowrap" }}>VR.</span>
              </span>
            </h1>
            <p className="lp-lead">
              Ativações, treinamentos, tours virtuais e apresentações de marca
              em realidade virtual. Do catálogo pronto ao projeto sob medida,
              com a equipe da Miniverso operando no evento.
            </p>
            <div className="lp-actions">
              <ActionLink
                className="btn"
                href={
                  "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Vi%20a%20p%C3%A1gina%20de%20Realidade%20Virtual%20da%20Miniverso%20e%20gostaria%20de%20solicitar%20uma%20proposta."
                }
                target="_blank"
                rel="noopener"
                data-track-location="hero"
              >
                Solicitar proposta{" "}
              </ActionLink>
            </div>
            <div className="lp-proof lp-seals" id="heroFoot">
              <div>
                <b>
                  <svg
                    className="lp-seal-ico"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path
                      d={
                        "M3 8.5A2.5 2.5 0 0 1 5.5 6h13A2.5 2.5 0 0 1 21 8.5v6a2.5 2.5 0 0 1-2.5 2.5h-3.2a1.5 1.5 0 0 1-1.3-.8l-.7-1.3a1.5 1.5 0 0 0-2.6 0l-.7 1.3a1.5 1.5 0 0 1-1.3.8H5.5A2.5 2.5 0 0 1 3 14.5z"
                      }
                    />
                    <path d="M3 11H1.5M21 11h1.5" />
                  </svg>
                  Pronto ou sob medida
                </b>
                <span>do catálogo ao projeto exclusivo</span>
              </div>
              <div>
                <b>
                  <svg
                    className="lp-seal-ico"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="10" cy="7" r="4" />
                    <path d="M10.3 15H7a4 4 0 0 0-4 4v2" />
                    <circle cx="18" cy="18" r="3" />
                    <path
                      d={
                        "m21.7 19.4-.9-.3M15.2 16.9l-.9-.3M16.6 21.7l.3-.9M19.1 15.2l.3-.9M19.6 21.7l-.4-1M16.8 15.3l-.4-1M14.3 19.6l1-.4M20.7 16.8l1-.4"
                      }
                    />
                  </svg>
                  Operação completa
                </b>
                <span>montagem, técnico e higienização</span>
              </div>
              <div>
                <b>
                  <svg
                    className="lp-seal-ico"
                    viewBox="0 0 24 24"
                    aria-hidden="true"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 20h.01" />
                    <path d="M8.5 16.43a5 5 0 0 1 7 0" />
                    <path d="M5 12.86a10 10 0 0 1 5.17-2.69" />
                    <path d="M19 12.86a10 10 0 0 0-2-1.52" />
                    <path d="M2 8.82a15 15 0 0 1 4.18-2.64" />
                    <path d="M22 8.82a15 15 0 0 0-11.29-3.76" />
                    <path d="m2 2 20 20" />
                  </svg>
                  Roda em qualquer lugar
                </b>
                <span>offline, sem fios e sem internet</span>
              </div>
            </div>
          </div>
          <div className="lp-cloud" id="lpCloud">
            <video
              id="lpCloudVideo"
              playsInline
              muted
              style={{ display: "none" }}
            />
            <span className="lp-cloud-hint" aria-hidden="true">
              passe o mouse · arraste para girar
            </span>
          </div>
        </div>
      </section>
      <section className="lp-ben" id="beneficios">
        <div className="container">
          <div className="lp-sec-head">
            <div>
              <SectionLabel className="slabel rv">
                [ 01 ] Benefícios
              </SectionLabel>
              <h2 className="lp-h2 rv">
                Por que usar <br />
                <em>realidade virtual.</em>
              </h2>
            </div>
            <p className="lp-sec-sub rv">
              Em feiras, eventos ou apresentações de produtos, a VR coloca o
              público dentro do que você quer mostrar.
            </p>
          </div>
          <div className="lp-ben-grid">
            <div className="lp-ben-i rv">
              <div className="lp-ben-ic">
                <svg viewBox="0 0 24 24">
                  <circle cx="12" cy="12" r="9" />
                  <circle cx="12" cy="12" r="5" />
                  <circle cx="12" cy="12" r="1.2" />
                </svg>
              </div>
              <h3>Atenção total</h3>
              <p>
                Com os óculos, não tem celular nem distração por perto. A pessoa
                fica dentro da experiência do começo ao fim.
              </p>
            </div>
            <div className="lp-ben-i rv">
              <div className="lp-ben-ic">
                <svg viewBox="0 0 24 24">
                  <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
                </svg>
              </div>
              <h3>Alto impacto em ativações</h3>
              <p>
                Em eventos e ativações, a pessoa fica imersa numa experiência
                com a sua marca, e isso deixa uma lembrança muito maior do que
                um banner ou um folheto.
              </p>
            </div>
            <div className="lp-ben-i rv">
              <div className="lp-ben-ic">
                <svg viewBox="0 0 24 24">
                  <path d="M4 12a8 8 0 0 1 13.7-5.6L20 9" />
                  <path d="M20 4v5h-5" />
                  <path d="M20 12a8 8 0 0 1-13.7 5.6L4 15" />
                  <path d="M4 20v-5h5" />
                </svg>
              </div>
              <h3>Aprender fazendo</h3>
              <p>
                Em treinamentos e simulações, a pessoa pratica procedimentos sem
                risco, com pontuação, e repete quantas vezes precisar.
              </p>
            </div>
            <div className="lp-ben-i rv">
              <div className="lp-ben-ic">
                <svg viewBox="0 0 24 24">
                  <path d="M3 21V9l9-6 9 6v12" />
                  <path d="M9 21v-7h6v7" />
                  <path d="M3 21h18" />
                </svg>
              </div>
              <h3>Mostrar o que ainda não existe</h3>
              <p>
                Um imóvel na planta, um produto em lançamento ou um ambiente
                inteiro podem ser visitados antes de ficarem prontos.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="lp-app" id="aplicacoes">
        <div className="container">
          <div className="lp-sec-head">
            <div>
              <SectionLabel className="slabel rv">
                [ 02 ] Aplicações
              </SectionLabel>
              <h2 className="lp-h2 rv">
                Onde a realidade virtual <em>funciona.</em>
              </h2>
            </div>
            <p className="lp-sec-sub rv">
              As experiências rodam offline, direto nos óculos, sem fios e sem
              internet. Dá para levar a VR a uma feira, a uma sala de
              treinamento ou a um estande de vendas.
            </p>
          </div>
          <div className="lp-app-list">
            <div className="lp-app-i rv">
              <span className="lp-app-n">01</span>
              <h3>Eventos e ativações de marca</h3>
              <p>
                Games e experiências para feiras, congressos, lançamentos e
                convenções, com ranking e telão para quem está em volta.
              </p>
            </div>
            <div className="lp-app-i rv">
              <span className="lp-app-n">02</span>
              <h3>Treinamento em realidade virtual</h3>
              <p>
                Simulações para praticar procedimentos sem risco, com pontuação
                e repetição, para capacitação, integração de equipes e SIPAT.
              </p>
            </div>
            <div className="lp-app-i rv">
              <span className="lp-app-n">03</span>
              <h3>Tour virtual de imóveis e ambientes</h3>
              <p>
                O cliente caminha pelo apartamento, pelas áreas comuns e vê a
                vista antes de a obra começar. Ideal para estande de vendas e
                imóvel na planta.
              </p>
            </div>
            <div className="lp-app-i rv">
              <span className="lp-app-n">04</span>
              <h3>Apresentação de produto</h3>
              <p>
                Produtos grandes, complexos ou ainda em desenvolvimento
                mostrados em detalhe, dentro de um cenário com a sua marca.
              </p>
            </div>
            <div className="lp-app-i rv">
              <span className="lp-app-n">05</span>
              <h3>Experiências institucionais</h3>
              <p>
                A história e os valores da organização contados de um jeito que
                o público vive por dentro, para associações, congressos e
                endomarketing.
              </p>
            </div>
            <div className="lp-app-i rv">
              <span className="lp-app-n">06</span>
              <h3>Integração de equipes</h3>
              <p>
                Apresente ambientes, rotinas e procedimentos a novos
                colaboradores com simulações de situações de trabalho.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="lp-formats" id="tipos">
        <div className="container">
          <div className="lp-sec-head">
            <div>
              <SectionLabel className="slabel rv">
                [ 03 ] Tipos de projeto
              </SectionLabel>
              <h2 className="lp-h2 rv">
                Sob medida <br />
                <em>para o seu evento.</em>
              </h2>
            </div>
            <p className="lp-sec-sub rv">
              Em todos, a experiência sai com a identidade da sua marca.
            </p>
          </div>
          <div className="lp-tipo-grid">
            <a className="lp-tipo rv" href="#catalogo">
              <div className="lp-tipo-img">
                <img
                  src="/assets/vr-lp-game.webp"
                  alt={
                    "Convidada jogando arco e flecha em realidade virtual com a partida no telão"
                  }
                  loading="lazy"
                  width="720"
                  height="1280"
                />
              </div>
              <div className="lp-tipo-body">
                <h3>Experiências de catálogo</h3>
                <p>
                  Experiências prontas e produção rápida, com personalização
                  para a sua marca.
                </p>
                <div className="lp-fmt-ideal">
                  <span>Ideal para</span>feiras, ativações e prazos curtos
                </div>
                <div className="lp-fmt-cta">
                  Ver o catálogo{" "}
                  <span className="arr">
                    <svg viewBox="0 0 24 24">
                      <path d="M7 17L17 7M9 7h8v8" />
                    </svg>
                  </span>
                </div>
              </div>
            </a>
            <a
              className="lp-tipo rv is-hot"
              href={
                "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Vi%20a%20p%C3%A1gina%20de%20Realidade%20Virtual%20da%20Miniverso%20e%20gostaria%20de%20pedir%20um%20or%C3%A7amento%20de%20um%20game%20ou%20experi%C3%AAncia%20personalizada."
              }
              target="_blank"
              rel="noopener"
              data-track-location="types"
            >
              <div className="lp-tipo-flag">Mais completo</div>
              <div className="lp-tipo-img">
                <img
                  src="/assets/vr-lp-estande.webp"
                  alt={
                    "Estande com jogo de corrida em realidade virtual no telão"
                  }
                  loading="lazy"
                  width="720"
                  height="1280"
                />
              </div>
              <div className="lp-tipo-body">
                <h3>Games e experiências personalizadas</h3>
                <p>
                  Criados do zero a partir do seu briefing, com a sua marca no
                  centro do jogo.
                </p>
                <div className="lp-fmt-ideal">
                  <span>Ideal para</span>lançamentos, estandes de marca e
                  campanhas
                </div>
                <div className="lp-fmt-cta">
                  Pedir orçamento{" "}
                  <span className="arr">
                    <svg
                      className="wa"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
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
                  </span>
                </div>
              </div>
            </a>
            <a
              className="lp-tipo rv"
              href={
                "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Vi%20a%20p%C3%A1gina%20de%20Realidade%20Virtual%20da%20Miniverso%20e%20gostaria%20de%20pedir%20um%20or%C3%A7amento%20de%20um%20treinamento%20ou%20experi%C3%AAncia%20corporativa."
              }
              target="_blank"
              rel="noopener"
              data-track-location="types"
            >
              <div className="lp-tipo-img">
                <img
                  src="/assets/vr-lp-treino.webp"
                  alt={
                    "Participante com óculos de realidade virtual em treinamento corporativo"
                  }
                  loading="lazy"
                  width="720"
                  height="1280"
                />
              </div>
              <div className="lp-tipo-body">
                <h3>Treinamentos e experiências corporativas</h3>
                <p>
                  Simulações para capacitar equipes e experiências que contam a
                  história da empresa.
                </p>
                <div className="lp-fmt-ideal">
                  <span>Ideal para</span>capacitação, integração e endomarketing
                </div>
                <div className="lp-fmt-cta">
                  Pedir orçamento{" "}
                  <span className="arr">
                    <svg
                      className="wa"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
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
                  </span>
                </div>
              </div>
            </a>
          </div>
          <a
            className="lp-rent rv"
            href={
              "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Gostaria%20de%20consultar%20a%20loca%C3%A7%C3%A3o%20de%20%C3%B3culos%20VR%20da%20Miniverso%20para%20um%20evento."
            }
            target="_blank"
            rel="noopener"
            data-track-location="rent"
          >
            <div className="lp-rent-img">
              <img
                src="/assets/vr-lp-locacao.webp"
                alt="Óculos Meta Quest 3 com acessório BoboVR e controles"
                loading="lazy"
                width="720"
                height="1280"
              />
            </div>
            <div className="lp-rent-body">
              <span>Só precisa dos óculos?</span>
              <h3>Locação de óculos VR</h3>
              <p>
                Meta Quest 3 higienizados e configurados, com ou sem técnico da
                Miniverso.
              </p>
            </div>
            <div className="lp-rent-cta">
              <span className="btn">
                Consultar a locação{" "}
                <span className="arr">
                  <svg
                    className="wa"
                    viewBox="0 0 24 24"
                    xmlns="http://www.w3.org/2000/svg"
                  >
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
                </span>
              </span>
            </div>
          </a>
        </div>
      </section>
      <section className="lp-strip numbers lp-proj" id="ativacoes">
        <div className="container">
          <div className="lp-strip-head">
            <SectionLabel className="slabel rv">[ 04 ] Projetos</SectionLabel>
          </div>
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
      <section className="lp-dif" id="por-que-Miniverso">
        <div className="container">
          <SectionLabel className="slabel rv">
            [ 05 ] Por que a Miniverso
          </SectionLabel>
          <h2 className="lp-h2 rv">
            Você cuida do público. <br />
            <em>A ativação fica com a gente.</em>
          </h2>
          <div className="lp-dif-grid">
            <div className="lp-dif-i rv">
              <div className="lp-dif-n">01</div>
              <h3>Acessibilidade e experiência do usuário</h3>
              <p>
                Instruções claras, comandos simples e experiências de alta
                qualidade, para que qualquer pessoa entenda e aproveite, mesmo
                quem nunca usou VR.
              </p>
            </div>
            <div className="lp-dif-i rv">
              <div className="lp-dif-n">02</div>
              <h3>Técnico do começo ao fim</h3>
              <p>
                Um técnico da Miniverso monta, configura e orienta cada pessoa
                antes de colocar os óculos.
              </p>
            </div>
            <div className="lp-dif-i rv">
              <div className="lp-dif-n">03</div>
              <h3>Equipamento impecável</h3>
              <p>
                Óculos novos, baterias carregadas e higienização entre cada
                usuário. A apresentação também faz parte da experiência.
              </p>
            </div>
            <div className="lp-dif-i rv">
              <div className="lp-dif-n">04</div>
              <h3>Portátil e fácil de montar</h3>
              <p>
                Tudo roda offline, sem fios e sem internet. Se o local não tem
                Wi-Fi ou o estande é pequeno, não precisa se preocupar.
              </p>
            </div>
          </div>
        </div>
      </section>
      <section className="lp-steps" id="como-funciona">
        <div className="container">
          <SectionLabel className="slabel rv">
            [ 06 ] Como funciona
          </SectionLabel>
          <h2 className="lp-h2 rv">
            Do contato inicial <em>ao dia do evento.</em>
          </h2>
          <p className="lp-steps-sub rv">
            Nossa equipe ajuda com ideias e soluções em cada etapa, para que
            cada projeto seja um sucesso.
          </p>
          <ol className="lp-steps-list">
            <li className="rv">
              <div className="lp-step-n">01</div>
              <h3>Contato inicial</h3>
              <p>
                Você conta o objetivo e o público. Nossa equipe sugere ideias e
                o melhor caminho: catálogo, personalizado ou corporativo.
              </p>
            </li>
            <li className="rv">
              <div className="lp-step-n">02</div>
              <h3>Proposta</h3>
              <p>
                Analisamos a viabilidade e enviamos a proposta. Você só segue se
                fizer sentido.
              </p>
            </li>
            <li className="rv">
              <div className="lp-step-n">03</div>
              <h3>Produção</h3>
              <p>
                Aplicamos a sua marca ou criamos a experiência do zero e
                testamos tudo nos óculos. Você aprova antes da estreia.
              </p>
            </li>
            <li className="rv">
              <div className="lp-step-n">04</div>
              <h3>Operação</h3>
              <p>
                Levamos os óculos configurados e operamos a experiência com o
                público, no estande, na sua empresa ou onde ela acontecer.
              </p>
            </li>
          </ol>
          <div className="lp-steps-cta rv">
            <ActionLink
              className="btn"
              href={
                "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Vi%20a%20p%C3%A1gina%20de%20Realidade%20Virtual%20da%20Miniverso%20e%20gostaria%20de%20pedir%20um%20or%C3%A7amento."
              }
              target="_blank"
              rel="noopener"
              data-track-location="steps"
            >
              Pedir orçamento{" "}
            </ActionLink>
          </div>
        </div>
      </section>
      <section className="lp-faq" id="perguntas">
        <div className="container lp-faq-grid">
          <div>
            <SectionLabel className="slabel rv">[ 07 ] Perguntas</SectionLabel>
            <h2 className="lp-h2 rv">
              Antes de <em>pedir o orçamento.</em>
            </h2>
            <a
              className="lp-link rv"
              href={
                "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Vi%20a%20p%C3%A1gina%20de%20Realidade%20Virtual%20da%20Miniverso%20e%20gostaria%20de%20saber%20mais."
              }
              target="_blank"
              rel="noopener"
              data-track-location="faq"
            >
              Outra dúvida? Fale no WhatsApp{" "}
              <span className="arr">
                <svg viewBox="0 0 24 24">
                  <path d="M7 17L17 7M9 7h8v8" />
                </svg>
              </span>
            </a>
          </div>
          <div className="lp-faq-list">
            <details className="lp-faq-i rv">
              <summary>
                <span className="lp-faq-q">
                  A realidade virtual serve além de eventos?
                </span>
                <span className="lp-faq-x" aria-hidden="true" />
              </summary>
              <div className="lp-faq-a">
                Sim. Treinamentos, tours virtuais de imóveis, apresentações de
                produto e experiências institucionais funcionam na sua empresa,
                no estande de vendas ou onde o seu público estiver.
              </div>
            </details>
            <details className="lp-faq-i rv">
              <summary>
                <span className="lp-faq-q">
                  Vocês fazem VR para SIPAT e segurança do trabalho?
                </span>
                <span className="lp-faq-x" aria-hidden="true" />
              </summary>
              <div className="lp-faq-a">
                Sim. Criamos simulações de segurança do trabalho em que o
                colaborador identifica riscos e pratica procedimentos sem se
                expor a perigo real, com pontuação e ranking. Elas rodam
                offline, direto nos óculos, e levam a identidade da sua empresa.
              </div>
            </details>
            <details className="lp-faq-i rv">
              <summary>
                <span className="lp-faq-q">
                  Qual a diferença entre catálogo e personalizado?
                </span>
                <span className="lp-faq-x" aria-hidden="true" />
              </summary>
              <div className="lp-faq-a">
                No catálogo, a experiência já existe e a gente aplica a sua
                marca, por isso a produção é rápida. No personalizado, criamos a
                experiência do zero a partir do seu briefing.
              </div>
            </details>
            <details className="lp-faq-i rv">
              <summary>
                <span className="lp-faq-q">Dá para alugar só os óculos?</span>
                <span className="lp-faq-x" aria-hidden="true" />
              </summary>
              <div className="lp-faq-a">
                Sim. São três formas: só os óculos Meta Quest 3, com a sua
                equipe conduzindo as sessões; com um técnico da Miniverso no
                local; ou com uma experiência criada para rodar neles.{" "}
                <a href="/locacao-oculos-vr">Veja como funciona a locação</a>.
              </div>
            </details>
            <details className="lp-faq-i rv">
              <summary>
                <span className="lp-faq-q">Os óculos são higienizados?</span>
                <span className="lp-faq-x" aria-hidden="true" />
              </summary>
              <div className="lp-faq-a">Sim, entre um usuário e outro.</div>
            </details>
            <details className="lp-faq-i rv">
              <summary>
                <span className="lp-faq-q">
                  Precisa de internet, computador ou cabos?
                </span>
                <span className="lp-faq-x" aria-hidden="true" />
              </summary>
              <div className="lp-faq-a">
                Não. As experiências rodam offline, direto nos óculos, sem fios.
                Não dependem do Wi-Fi do local: a pessoa coloca e já está
                dentro.
              </div>
            </details>
            <details className="lp-faq-i rv">
              <summary>
                <span className="lp-faq-q">
                  Como consultar a disponibilidade para a minha cidade?
                </span>
                <span className="lp-faq-x" aria-hidden="true" />
              </summary>
              <div className="lp-faq-a">
                Conte a cidade e a data no formulário que a gente avalia a
                operação.
              </div>
            </details>
            <details className="lp-faq-i rv">
              <summary>
                <span className="lp-faq-q">Quanto custa?</span>
                <span className="lp-faq-x" aria-hidden="true" />
              </summary>
              <div className="lp-faq-a">
                Depende do formato, da produção e dos dias de uso. A análise de
                viabilidade é por nossa conta e você recebe a proposta antes de
                qualquer compromisso. <a href="#formulario">Peça a sua</a>.
              </div>
            </details>
          </div>
        </div>
      </section>
      <section className="form-sec" id="formulario">
        <canvas id="rippleCanvas" width="1311" height="1107" />
        <div className="form-inner container">
          <div className="form-left">
            <SectionLabel className="slabel rv">[ 08 ] Orçamento</SectionLabel>
            <h2 className="form-h2 rv">
              Nos conte <br />a sua <em>ideia</em>.
            </h2>
            <p className="form-sub rv">
              Objetivo, público, data e cidade. Pode ser uma experiência do
              catálogo, um game com a sua marca, um treinamento, um tour virtual
              ou só os óculos.
            </p>
            <ul className="lp-checks rv">
              <li>A análise de viabilidade é por nossa conta.</li>
              <li>
                Você recebe a proposta em até 24h, antes de qualquer
                compromisso.
              </li>
              <li>Um técnico da Miniverso opera tudo do começo ao fim.</li>
              <li>Óculos higienizados entre um usuário e outro.</li>
            </ul>
          </div>
          <ContactForm
            phone
            formId="realidade_virtual"
            question="O que você procura?"
            prompt="Objetivo, data, cidade e o que você imagina"
            options={[
              ["vr-catalogo", "Experiência do catálogo"],
              ["vr", "Game ou experiência personalizada"],
              ["vr-treinamento", "Treinamento ou corporativo"],
              ["loc", "Só a locação dos óculos"],
              ["nao", "Ainda não sei"],
            ]}
          />
        </div>
      </section>
      <dialog className="lp-modal" id="catalogo" aria-labelledby="lpCatTitle">
        <div className="lp-modal-box">
          <button
            className="lp-modal-x"
            type="button"
            aria-label="Fechar o catálogo"
          />
          <div className="lp-case-grid lp-modal-grid">
            <div className="lp-visor lp-case-visor lp-modal-visor">
              <video
                data-src="assets/video-midea.mp4"
                poster="/assets/vr-lp-g1.webp"
                muted
                loop
                playsInline
                preload="none"
                aria-label="Vídeo do arco e flecha em realidade virtual"
              />
              <figcaption>
                <span className="lp-rec" />
                Arco e flecha · Midea, 40 anos da Mtec
              </figcaption>
            </div>
            <div className="lp-case-copy">
              <SectionLabel className="slabel">Catálogo</SectionLabel>
              <h2 className="lp-h2" id="lpCatTitle">
                Experiências prontas <em>com a sua marca.</em>
              </h2>
              <div className="lp-case-row">
                <span>Arco e flecha</span>
                <p>
                  Acertar o máximo de alvos no tempo, com ranking entre os
                  participantes. Os alvos e o cenário ganham a sua marca.
                </p>
              </div>
              <div className="lp-case-row">
                <span>Portal</span>
                <p>
                  O público atravessa um portal e chega a um cenário com a
                  identidade da sua marca.
                </p>
              </div>
              <div className="lp-case-row">
                <span>Corrida</span>
                <p>
                  Uma volta contra o relógio, com o carro e a pista nas cores da
                  marca e ranking ao vivo.
                </p>
              </div>
              <div className="lp-case-row">
                <span>Montanha-russa</span>
                <p>
                  Um passeio rápido por um cenário com a sua marca. Boa para
                  ações com muito fluxo de público.
                </p>
              </div>
              <div className="lp-case-result">
                <b>4</b>
                <p>
                  experiências prontas no catálogo para aplicar a sua marca, com
                  produção rápida.
                </p>
              </div>
              <ActionLink
                className="btn lp-modal-cta"
                href={
                  "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Vi%20o%20cat%C3%A1logo%20de%20experi%C3%AAncias%20em%20realidade%20virtual%20da%20Miniverso%20e%20quero%20uma%20experi%C3%AAncia%20do%20cat%C3%A1logo."
                }
                target="_blank"
                rel="noopener"
                data-track-location="catalog"
              >
                Quero uma experiência do catálogo{" "}
              </ActionLink>
            </div>
          </div>
        </div>
      </dialog>
      <SiteFooter
        links={[
          ["Aplicações", "#aplicacoes"],
          ["Tipos de projeto", "#tipos"],
          ["Catálogo", "#catalogo"],
          ["Perguntas", "#perguntas"],
          ["Locação de óculos VR", "/locacao-oculos-vr"],
          ["Projetos", "/projetos"],
        ]}
        heading="Navegação"
      />
      <ServiceTicker />
      <a
        className="wa-float"
        id="waFloat"
        href={
          "https://wa.me/5598988118091?text=Ol%C3%A1%21%20Vi%20a%20p%C3%A1gina%20de%20Realidade%20Virtual%20da%20Miniverso%20e%20gostaria%20de%20saber%20mais."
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
  title: "Realidade Virtual para Empresas e Eventos | Miniverso",
  description:
    "Realidade virtual para empresas: eventos e ativações, treinamento em VR, tour virtual e experiências de marca, do catálogo pronto ao projeto sob medida.",
  styles: [
    "/styles/landing-base.css",
    "/styles/realidade-virtual.css",
    "/styles/realidade-virtual-2.css",
    "/styles/realidade-virtual-3.css",
    "/styles/realidade-virtual-4.css",
    "/styles/realidade-virtual-5.css",
    "/assets/miniverso/marca.css",
    "/styles/surfaces.css",
  ],
  scripts: [
    "/assets/inicio.js",
    "/vendor/anime.min.js",
    "/interactions/intro.js",
    "/interactions/landing.js",
    "/interactions/scroll-feedback.js",
    "/interactions/floating-contact.js",
    "/interactions/vr-preview.js",
    "/interactions/catalogue.js",
  ],
  game: false,
};
