import Document, { Html, Head, Main, NextScript } from "next/document";

export default class SiteDocument extends Document {
  render() {
    const route = this.props.__NEXT_DATA__.page;
    const game = route.startsWith("/kyusudoku");
    const home = route === "/kyusudoku";
    return (
      <Html lang={game ? "en" : "pt-BR"}>
        <Head />
        <body
          data-scroll-preset={["/realidade-virtual","/realidade-aumentada","/telas-interativas","/locacao-oculos-vr"].includes(route) ? "service" : undefined}
          data-page={game ? (home ? "home" : "privacy") : undefined}
          data-title={
            game ? (home ? "meta.title" : "privacy.metaTitle") : undefined
          }
        >
          <Main />
          <NextScript />
        </body>
      </Html>
    );
  }
}
