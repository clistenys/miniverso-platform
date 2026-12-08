import {findProject} from "../../server/portfolio.mjs";
import {demoSummary} from "../../server/telemetry.mjs";
export async function getServerSideProps({params}) {
 const project=findProject(params.slug);
 if (!project) return {notFound:true};
 let summary = null;
 if (project.slug === 'reciclaverso') {
   try { summary = demoSummary(); } catch { console.error('Consulta da telemetria indisponível.'); }
 }
 return {props:{project,summary,metadata:{title:project.title+" · Miniverso",description:project.summary}}};
}
export {default} from "../../views/portfolio/[slug]";
