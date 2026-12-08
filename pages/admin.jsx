import {signedIn} from '../server/auth.mjs';
import {listProjects} from '../server/portfolio.mjs';
export async function getServerSideProps({req,res}) {
  res.setHeader('Cache-Control','private, no-store');
  const authenticated=signedIn(req);
  return {props:{authenticated,initialProjects:authenticated?listProjects():[]}};
}
export {default} from "../views/admin";
