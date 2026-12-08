import {findProject} from "../../server/portfolio.mjs";
import {demoSummary} from "../../server/telemetry.mjs";
import ScoreDashboard from "../../components/ScoreDashboard";
export async function getServerSideProps({params}) {
 const project=findProject(params.slug);
 if (!project) return {notFound:true};
 let summary = null;
 if (project.slug === 'reciclaverso') {
   try { summary = demoSummary(); } catch { console.error('Consulta da telemetria indisponível.'); }
 }
 return {props:{project,summary,metadata:{title:project.title+" · Miniverso",description:project.summary}}};
}
import { SiteHeader, SiteFooter } from "../../components/SiteChrome";
import ProjectDetail from "../../components/ProjectDetail";
export default function Page({project,summary}) {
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
      <ProjectDetail project={project}>
        {project.slug === 'reciclaverso' && <ScoreDashboard initial={summary} />}
      </ProjectDetail>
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
