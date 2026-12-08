export default function Page() {
  return (
    <>
      <a className="skip" href="#main" data-i18n="skip">
        Skip to content
      </a>

      <header className="top">
        <div className="wrap">
          <a className="brand" href="/kyusudoku">
            <img
              src="/kyusudoku/assets/img/selo-128.webp"
              alt=""
              width="36"
              height="36"
            />
            <span>Kyu Sudoku</span>
          </a>
          <nav className="nav" aria-label="Kyu Sudoku">
            <a href="#features" data-i18n="nav.features">
              Features
            </a>
            <a href="#screens" data-i18n="nav.screens">
              Screenshots
            </a>
            <a href="/kyusudoku/privacy" data-i18n="nav.privacy">
              Privacy
            </a>
          </nav>
          <div className="langs" role="group" aria-label="Language / Idioma">
            <button type="button" data-set-lang="en" aria-pressed="true">
              EN
            </button>
            <button type="button" data-set-lang="pt" aria-pressed="false">
              PT
            </button>
            <button type="button" data-set-lang="es" aria-pressed="false">
              ES
            </button>
          </div>
        </div>
      </header>

      <main id="main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="wrap">
            <div>
              <img
                className="hero-logo"
                src="/kyusudoku/assets/img/logo.webp"
                width="1400"
                height="395"
                alt="Kyu Sudoku logo"
                data-i18n-alt="hero.logoAlt"
              />
              <h1 id="hero-title" data-i18n="hero.title">
                Sudoku at your own pace.
              </h1>
              <p className="lead" data-i18n="hero.text">
                A cozy sudoku for Meta Quest. Play in your own room in mixed
                reality, or in a quiet loft at sunset. Tap a cell, tap a digit.
              </p>

              <a
                className="cta"
                href="https://www.meta.com/experiences/1380610781807846/"
                rel="noopener"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path
                    d={
                      "M3 12a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-3l-1.5-2h-3L9 17H6a3 3 0 0 1-3-3z"
                    }
                  />
                </svg>
                <span data-i18n="hero.cta">
                  Available on the Meta Horizon Store
                </span>
              </a>
              <p className="devices">
                Meta Quest 3 · Meta Quest 3S · Meta Quest Pro
              </p>
            </div>
            <img
              className="hero-board"
              src="/kyusudoku/assets/img/tabuleiro.webp"
              width="958"
              height="1100"
              alt="The Kyu Sudoku wooden tray with a puzzle in progress"
              data-i18n-alt="hero.boardAlt"
            />
          </div>
        </section>

        <div className="facts">
          <div className="wrap">
            <ul>
              <li data-i18n="fact.1">
                Endless puzzles, always with a single solution
              </li>
              <li data-i18n="fact.2">No guessing: logic is always enough</li>
              <li data-i18n="fact.3">Plays offline</li>
              <li data-i18n="fact.4">English, Português, Español</li>
            </ul>
          </div>
        </div>

        <section className="name" aria-labelledby="name-title">
          <div className="wrap">
            <div className="tiles" aria-hidden="true">
              <div className="tile">
                <div>
                  <div className="kanji">九</div>
                  <small data-i18n="name.nine">kyu · nine</small>
                </div>
              </div>
              <div className="tile rest">
                <div>
                  <div className="kanji">休</div>
                  <small data-i18n="name.rest">kyu · rest</small>
                </div>
              </div>
            </div>
            <div>
              <span className="kicker" data-i18n="name.kicker">
                The name
              </span>
              <h2 id="name-title" data-i18n="name.title">
                Nine, and a pause
              </h2>
              <p data-i18n="name.text1">
                In Japanese, 九 (kyu) means nine: nine digits, nine rows, nine
                columns, nine boxes. And 休, also read kyu, means rest.
              </p>
              <p data-i18n="name.text2">
                That's where the idea came from: a sudoku to rest your mind, at
                your own pace. Every puzzle is made on the spot, and every
                bonsai is yours alone.
              </p>
            </div>
          </div>
        </section>

        <section
          className="features"
          id="features"
          aria-labelledby="feat-title"
        >
          <div className="wrap">
            <div className="section-head">
              <span className="kicker" data-i18n="feat.kicker">
                Made to unwind
              </span>
              <h2 id="feat-title" data-i18n="feat.title">
                Quiet, tactile, yours
              </h2>
            </div>
            <div className="grid4">
              <article className="card">
                <div className="icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 21V9l9-6 9 6v12" />
                    <path d="M9 21v-6h6v6" />
                    <path d="M3 21h18" />
                  </svg>
                </div>
                <h3 data-i18n="f1.title">Your room, or a quiet loft</h3>
                <p data-i18n="f1.text">
                  The wooden tray appears right in front of you, in mixed
                  reality. Or swap your room for a loft at sunset or at night,
                  with the city outside.
                </p>
              </article>
              <article className="card">
                <div className="icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 11V5.5a1.5 1.5 0 0 1 3 0V11" />
                    <path d="M12 10.5V9a1.5 1.5 0 0 1 3 0v2" />
                    <path
                      d={
                        "M15 10.5a1.5 1.5 0 0 1 3 0V15a6 6 0 0 1-6 6h-.5a6 6 0 0 1-4.6-2.2L4.5 16a1.6 1.6 0 0 1 2.4-2.1L9 16"
                      }
                    />
                  </svg>
                </div>
                <h3 data-i18n="f2.title">Tap a cell, tap a digit</h3>
                <p data-i18n="f2.text">
                  Play with your hands or with controllers. Move the tray by its
                  handles and resize it with both hands. Left-handed mode
                  included.
                </p>
              </article>
              <article className="card">
                <div className="icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M9 18h6" />
                    <path d="M10 21h4" />
                    <path
                      d={
                        "M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1.1 2V16h5v-.2c.1-.8.5-1.5 1.1-2A6 6 0 0 0 12 3z"
                      }
                    />
                  </svg>
                </div>
                <h3 data-i18n="f3.title">Hints that teach</h3>
                <p data-i18n="f3.text">
                  The bulb doesn't just hand you the answer. First it shows
                  where to look and why; then, only if you want, the digit.
                </p>
              </article>
              <article className="card">
                <div className="icon" aria-hidden="true">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M12 21v-8" />
                    <path d="M12 13c0-3 2-5 6-5 0 3-2 5-6 5z" />
                    <path d="M12 15c0-3-2-5-6-5 0 3 2 5 6 5z" />
                    <path d="M7 21h10" />
                  </svg>
                </div>
                <h3 data-i18n="f4.title">A bonsai that grows with you</h3>
                <p data-i18n="f4.text">
                  Your first win each day earns a pouch of seeds. Shake it over
                  your tree and watch it grow. Every bonsai is generated just
                  for you, with six species to collect.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section className="modes" aria-labelledby="modes-title">
          <div className="wrap">
            <div className="section-head">
              <span className="kicker" data-i18n="modes.kicker">
                Modes
              </span>
              <h2 id="modes-title" data-i18n="modes.title">
                Three ways to play
              </h2>
            </div>
            <div className="grid3">
              <article className="mode" style={{ "--c": "#cf4636" }}>
                <h3 data-i18n="m1.title">Classic</h3>
                <p data-i18n="m1.text">
                  Five levels, from Easy to Master, or let Surprise pick one. 3
                  hints and 3 mistakes per game.
                </p>
              </article>
              <article className="mode" style={{ "--c": "#e2b75a" }}>
                <h3 data-i18n="m2.title">Daily challenge</h3>
                <p data-i18n="m2.text">
                  A new puzzle every day, the same for everyone. It changes at
                  midnight, your local time.
                </p>
              </article>
              <article className="mode" style={{ "--c": "#a9c79a" }}>
                <h3 data-i18n="m3.title">Zen</h3>
                <p data-i18n="m3.text">
                  Easy puzzles with no clock and no limits. Just you and the
                  board.
                </p>
              </article>
            </div>
          </div>
        </section>

        <section
          className="gallery"
          id="screens"
          aria-labelledby="gallery-title"
        >
          <div className="wrap">
            <div className="section-head">
              <span className="kicker" data-i18n="gallery.kicker">
                Screenshots
              </span>
              <h2 id="gallery-title" data-i18n="gallery.title">
                A look inside
              </h2>
            </div>

            <div className="grid">
              <button
                type="button"
                data-full="/kyusudoku/assets/img/captura-1.webp"
              >
                <img
                  src="/kyusudoku/assets/img/captura-1-mini.webp"
                  width="800"
                  height="450"
                  loading="lazy"
                  alt="The board in the Loft at sunset"
                  data-i18n-alt="shot.1"
                />
              </button>
              <button
                type="button"
                data-full="/kyusudoku/assets/img/captura-2.webp"
              >
                <img
                  src="/kyusudoku/assets/img/captura-2-mini.webp"
                  width="800"
                  height="450"
                  loading="lazy"
                  alt="A hint card at night"
                  data-i18n-alt="shot.2"
                />
              </button>
              <button
                type="button"
                data-full="/kyusudoku/assets/img/captura-3.webp"
              >
                <img
                  src="/kyusudoku/assets/img/captura-3-mini.webp"
                  width="800"
                  height="450"
                  loading="lazy"
                  alt="Well done: a new pouch for the bonsai"
                  data-i18n-alt="shot.3"
                />
              </button>
              <button
                type="button"
                data-full="/kyusudoku/assets/img/captura-4.webp"
              >
                <img
                  src="/kyusudoku/assets/img/captura-4-mini.webp"
                  width="800"
                  height="450"
                  loading="lazy"
                  alt="The home menu"
                  data-i18n-alt="shot.4"
                />
              </button>
              <button
                type="button"
                data-full="/kyusudoku/assets/img/captura-5.webp"
              >
                <img
                  src="/kyusudoku/assets/img/captura-5-mini.webp"
                  width="800"
                  height="450"
                  loading="lazy"
                  alt="The home menu in the Loft at night"
                  data-i18n-alt="shot.5"
                />
              </button>
            </div>
          </div>
        </section>

        <section className="trailer" aria-labelledby="trailer-title" hidden>
          <div className="wrap">
            <div className="section-head">
              <span className="kicker" data-i18n="trailer.kicker">
                Trailer
              </span>
              <h2 id="trailer-title" data-i18n="trailer.title">
                See it in motion
              </h2>
            </div>
            <video
              controls
              preload="metadata"
              playsInline
              poster="/kyusudoku/assets/img/captura-1.webp"
            >
              <source src="/assets/video-kyu-sudoku.mp4" type="video/mp4" />
            </video>
          </div>
        </section>

        <section className="final" aria-labelledby="final-title">
          <div className="wrap">
            <img
              src="/kyusudoku/assets/img/icone-192.png"
              width="88"
              height="88"
              alt=""
            />
            <h2 id="final-title" data-i18n="final.title">
              Take a break. Play a sudoku.
            </h2>
            <p data-i18n="final.text">
              Kyu Sudoku is available for Meta Quest 3, Meta Quest 3S and Meta
              Quest Pro.
            </p>
            <a
              className="cta"
              href="https://www.meta.com/experiences/1380610781807846/"
              rel="noopener"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path
                  d={
                    "M3 12a3 3 0 0 1 3-3h12a3 3 0 0 1 3 3v2a3 3 0 0 1-3 3h-3l-1.5-2h-3L9 17H6a3 3 0 0 1-3-3z"
                  }
                />
              </svg>
              <span data-i18n="hero.cta">
                Available on the Meta Horizon Store
              </span>
            </a>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap">
          <span data-i18n="footer.made">
            Made with care by Melted Studio, in Brazil.
          </span>
          <span>
            <a href="/kyusudoku/privacy" data-i18n="footer.privacy">
              Privacy policy
            </a>
            ·<span data-i18n="footer.contact">Contact</span>:
            <a href="mailto:contato@melted.studio">contato@melted.studio</a>
          </span>
          <p className="tm" data-i18n="footer.tm">
            Meta, Meta Quest and Meta Horizon are trademarks of Meta Platforms,
            Inc. This site is not affiliated with Meta.
          </p>
        </div>
      </footer>

      <dialog className="lightbox">
        <button
          type="button"
          aria-label="Close"
          data-i18n-label="gallery.close"
        >
          ×
        </button>
        <img alt="" />
      </dialog>
    </>
  );
}
Page.presentation = {
  title: "Kyu Sudoku · Sudoku at your own pace, for Meta Quest",
  description:
    "A cozy sudoku for Meta Quest. Play in your own room in mixed reality, or in a quiet loft at sunset. Endless puzzles, hints that teach and a bonsai that grows with you.",
  styles: ["/kyusudoku/assets/css/site.css"],
  scripts: ["/kyusudoku/assets/js/site.js"],
  game: true,
};
