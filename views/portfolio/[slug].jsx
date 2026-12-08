import { SiteHeader, SiteFooter } from "../../components/SiteChrome";
import ProjectDetail from "../../components/ProjectDetail";
export default function Page({project}) {
  return (
    <>
      <div className="cur" id="cur" />
      <SiteHeader
        links={[
          ["Início", "/"],
          ["Projetos", "/projetos"],
          ["Sobre", "/#sobre"],
          ["Serviços", "/#servicos"],
          ["Contato", "/#contato"],
        ]}
        cta="Falar com a Miniverso"
        href="https://wa.me/5598988118091"
        back={["Projetos", "/projetos"]}
      />
      <ProjectDetail project={project} />
      <SiteFooter />
    </>
  );
}
Page.presentation = {
  title: "Reciclaverso · Miniverso",
  description:
    "Reciclaverso, a experiência de realidade virtual da Miniverso para praticar a separação de resíduos.",
  styles: [
    "/styles/projeto-reciclaverso.css",
    "/assets/miniverso/marca.css",
    "/styles/surfaces.css",
    "/styles/score-panel.css",
  ],
  scripts: ["/assets/inicio.js", "/vendor/anime.min.js"],
  game: false,
};
