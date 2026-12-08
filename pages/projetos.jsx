import { portfolioPageProps } from "../server/portfolio.mjs";
export async function getServerSideProps(){ return portfolioPageProps(); }
import { ProjectCards } from "../components/Project";
import { SiteHeader, SiteFooter } from "../components/SiteChrome";
export default function Page({projects}) {
  return (
    <>
      <div className="cur" id="cur" />
      <div id="cur-ring" />
      <div id="scroll-prog" />
      <SiteHeader
        links={[
          ["Início", "/"],
          ["Sobre", "/#sobre"],
          ["Serviços", "/#servicos"],
          ["Contato", "/#contato"],
        ]}
        cta="Solicitar proposta"
        href="https://wa.me/5598988118091"
        back={["Início", "/"]}
      />
      <header className="page-header">
        <div className="container">
          <div className="ph-label">Miniverso — Portfolio</div>
          <div className="ph-top">
            <h1>
              Nossos
              <br />
              <em>projetos.</em>
            </h1>
          </div>
        </div>
      </header>
      <section className="projects">
        <div className="container">
          <div className="projects-grid" id="grid">
            <ProjectCards projects={projects} listing />
          </div>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
Page.presentation = {
  title: "Projetos · Miniverso",
  description:
    "Reciclaverso, a experiência de realidade virtual da Miniverso para praticar a separação de resíduos.",
  styles: [
    "/styles/projetos.css",
    "/assets/miniverso/marca.css",
    "/styles/surfaces.css",
  ],
  scripts: [
    "/assets/inicio.js",
    "/vendor/anime.min.js",
    "/interactions/scroll-feedback-3.js",
  ],
  game: false,
};
