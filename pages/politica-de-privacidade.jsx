import { SiteHeader, SiteFooter } from "../components/SiteChrome";
export default function Page() {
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
          <div className="ph-label">Miniverso — Privacidade</div>
          <div className="ph-top">
            <h1>
              Política de
              <br />
              <em>privacidade.</em>
            </h1>
          </div>
        </div>
      </header>
      <div className="container">
        <article className="policy">
          <h2>Contato comercial</h2>
          <p>
            Ao pedir uma proposta, os dados que você preenche são usados para
            preparar uma mensagem no WhatsApp da Miniverso. Você pode revisar o
            texto antes de enviá-lo.
          </p>
          <h2>Câmera e navegação</h2>
          <p>
            A demonstração com gestos solicita permissão para usar a câmera e
            processa os movimentos no navegador. O site usa o armazenamento da
            sessão para lembrar a página de entrada.
          </p>
          <h2>Fale com a Miniverso</h2>
          <p>
            Para dúvidas sobre as informações compartilhadas no atendimento,
            entre em contato pelo{" "}
            <a href="https://wa.me/5598988118091">WhatsApp comercial</a>.
          </p>
        </article>
      </div>
      <SiteFooter />
    </>
  );
}
Page.presentation = {
  title: "Política de Privacidade · Miniverso",
  description:
    "Como a Miniverso coleta, usa e protege os dados de quem visita o site e entra em contato pelo formulário ou WhatsApp.",
  styles: [
    "/styles/projetos.css",
    "/styles/politica-de-privacidade.css",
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
