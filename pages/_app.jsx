import Head from "next/head";
import { useEffect } from "react";

// The immersive scenes own their canvases and listeners for one document visit.
// Load their classic scripts in dependency order, after React has hydrated.
function loadInteractions(scripts) {
  for (const entry of scripts) {
    const [src, minWidth] = Array.isArray(entry) ? entry : [entry, 0];
    if (innerWidth < minWidth) continue;
    const script = document.createElement("script");
    script.async = false;
    script.src = src;
    document.body.appendChild(script);
  }
}

const fallback = {
  title: "Miniverso",
  description: "",
  styles: [],
  scripts: [],
};

export default function App({ Component, pageProps }) {
  const { title, description, styles, scripts, game } =
    {...(Component.presentation || fallback), ...pageProps.metadata};
  useEffect(() => {
    loadInteractions(scripts);
  }, [scripts]);
  return (
    <>
      <Head>
        <title>{title}</title>
        <meta name="description" content={description} />
        <meta property="og:title" content={title} />
        <meta property="og:description" content={description} />
        <link
          rel="icon"
          href={
            game
              ? "/kyusudoku/assets/img/favicon-32.png"
              : "/assets/miniverso/isotipo-branco-aba.png"
          }
        />
        <link
          rel="apple-touch-icon"
          href={
            game
              ? "/kyusudoku/assets/img/apple-touch-icon.png"
              : "/favicon-180x180.png"
          }
        />
        {styles.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
      </Head>
      <Component {...pageProps} />
    </>
  );
}
