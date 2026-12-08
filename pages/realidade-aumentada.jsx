import { portfolioPageProps } from "../server/portfolio.mjs";
export async function getServerSideProps(){ return portfolioPageProps(); }
export {default} from "../views/realidade-aumentada";
