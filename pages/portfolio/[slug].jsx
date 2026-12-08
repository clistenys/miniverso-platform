import {findProject} from "../../server/portfolio.mjs";
export async function getServerSideProps({params}) {
 const project=findProject(params.slug);
 if (!project) return {notFound:true};
 return {props:{project,metadata:{title:project.title+" · Miniverso",description:project.summary}}};
}
export {default} from "../../views/portfolio/[slug]";
