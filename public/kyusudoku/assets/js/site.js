// Kyu Sudoku - site: idioma (EN/PT/ES), galeria e trailer. Sem dependencias e sem cookies.
(function () {
  "use strict";

  var T = {
    en: {
      "meta.title": "Kyu Sudoku · Sudoku at your own pace, for Meta Quest",
      "meta.desc": "A cozy sudoku for Meta Quest. Play in your own room in mixed reality, or in a quiet loft at sunset. Endless puzzles, hints that teach and a bonsai that grows with you.",
      "privacy.metaTitle": "Privacy policy · Kyu Sudoku",
      "skip": "Skip to content",
      "nav.features": "Features",
      "nav.screens": "Screenshots",
      "nav.privacy": "Privacy",
      "nav.home": "Kyu Sudoku",
      "hero.title": "Sudoku at your own pace.",
      "hero.text": "A cozy sudoku for Meta Quest. Play in your own room in mixed reality, or in a quiet loft at sunset. Tap a cell, tap a digit.",
      "hero.cta": "Available on the Meta Horizon Store",
      "hero.logoAlt": "Kyu Sudoku logo",
      "hero.boardAlt": "The Kyu Sudoku wooden tray with a puzzle in progress",
      "fact.1": "Endless puzzles, always with a single solution",
      "fact.2": "No guessing: logic is always enough",
      "fact.3": "Plays offline",
      "fact.4": "English, Português, Español",
      "name.kicker": "The name",
      "name.nine": "kyu · nine",
      "name.rest": "kyu · rest",
      "name.title": "Nine, and a pause",
      "name.text1": "In Japanese, 九 (kyu) means nine: nine digits, nine rows, nine columns, nine boxes. And 休, also read kyu, means rest.",
      "name.text2": "That's where the idea came from: a sudoku to rest your mind, at your own pace. Every puzzle is made on the spot, and every bonsai is yours alone.",
      "feat.kicker": "Made to unwind",
      "feat.title": "Quiet, tactile, yours",
      "f1.title": "Your room, or a quiet loft",
      "f1.text": "The wooden tray appears right in front of you, in mixed reality. Or swap your room for a loft at sunset or at night, with the city outside.",
      "f2.title": "Tap a cell, tap a digit",
      "f2.text": "Play with your hands or with controllers. Move the tray by its handles and resize it with both hands. Left-handed mode included.",
      "f3.title": "Hints that teach",
      "f3.text": "The bulb doesn't just hand you the answer. First it shows where to look and why; then, only if you want, the digit.",
      "f4.title": "A bonsai that grows with you",
      "f4.text": "Your first win each day earns a pouch of seeds. Shake it over your tree and watch it grow. Every bonsai is generated just for you, with six species to collect.",
      "modes.kicker": "Modes",
      "modes.title": "Three ways to play",
      "m1.title": "Classic",
      "m1.text": "Five levels, from Easy to Master, or let Surprise pick one. 3 hints and 3 mistakes per game.",
      "m2.title": "Daily challenge",
      "m2.text": "A new puzzle every day, the same for everyone. It changes at midnight, your local time.",
      "m3.title": "Zen",
      "m3.text": "Easy puzzles with no clock and no limits. Just you and the board.",
      "gallery.kicker": "Screenshots",
      "gallery.title": "A look inside",
      "shot.1": "The board in the Loft at sunset",
      "shot.2": "A hint card at night",
      "shot.3": "Well done: a new pouch for the bonsai",
      "shot.4": "The home menu",
      "shot.5": "The home menu in the Loft at night",
      "gallery.close": "Close",
      "trailer.kicker": "Trailer",
      "trailer.title": "See it in motion",
      "final.title": "Take a break. Play a sudoku.",
      "final.text": "Kyu Sudoku is available for Meta Quest 3, Meta Quest 3S and Meta Quest Pro.",
      "footer.made": "Made with care by Melted Studio, in Brazil.",
      "footer.privacy": "Privacy policy",
      "footer.contact": "Contact",
      "footer.tm": "Meta, Meta Quest and Meta Horizon are trademarks of Meta Platforms, Inc. This site is not affiliated with Meta."
    },
    pt: {
      "meta.title": "Kyu Sudoku · Sudoku sem pressa, para Meta Quest",
      "meta.desc": "Um sudoku aconchegante para Meta Quest. Jogue na sua sala em realidade mista ou num loft tranquilo ao entardecer. Puzzles infinitos, dicas que ensinam e um bonsai que cresce com você.",
      "privacy.metaTitle": "Política de privacidade · Kyu Sudoku",
      "skip": "Pular para o conteúdo",
      "nav.features": "Recursos",
      "nav.screens": "Imagens",
      "nav.privacy": "Privacidade",
      "nav.home": "Kyu Sudoku",
      "hero.title": "Sudoku sem pressa.",
      "hero.text": "Um sudoku aconchegante para Meta Quest. Jogue na sua própria sala, em realidade mista, ou num loft tranquilo ao entardecer. Toque na casa, toque no número.",
      "hero.cta": "Disponível na Meta Horizon Store",
      "hero.logoAlt": "Logo do Kyu Sudoku",
      "hero.boardAlt": "A bandeja de madeira do Kyu Sudoku com um puzzle em andamento",
      "fact.1": "Puzzles infinitos, sempre com solução única",
      "fact.2": "Sem chute: a lógica sempre basta",
      "fact.3": "Funciona sem internet",
      "fact.4": "English, Português, Español",
      "name.kicker": "O nome",
      "name.nine": "kyu · nove",
      "name.rest": "kyu · descanso",
      "name.title": "Nove, e uma pausa",
      "name.text1": "Em japonês, 九 (kyu) é nove: nove números, nove linhas, nove colunas, nove blocos. E 休, que também se lê kyu, quer dizer descanso.",
      "name.text2": "Daí nasceu a ideia: um sudoku pra descansar a cabeça, sem pressa. Cada puzzle é criado na hora, e cada bonsai é só seu.",
      "feat.kicker": "Feito para relaxar",
      "feat.title": "Calmo, tátil, do seu jeito",
      "f1.title": "Sua sala ou um loft tranquilo",
      "f1.text": "A bandeja de madeira aparece na sua frente, em realidade mista. Ou troque a sua sala por um loft ao entardecer ou à noite, com a cidade lá fora.",
      "f2.title": "Toque na casa, toque no número",
      "f2.text": "Jogue com as mãos ou com os controles. Mova a bandeja pelas alças e mude o tamanho dela com as duas mãos. Tem opção para canhotos.",
      "f3.title": "Dicas que ensinam",
      "f3.text": "A lâmpada não entrega a resposta de cara. Primeiro mostra onde olhar e por quê; depois, só se você quiser, o número.",
      "f4.title": "Um bonsai que cresce com você",
      "f4.text": "A primeira vitória de cada dia rende um saquinho de pó. Sacuda em cima da árvore e veja-a crescer. Cada bonsai é gerado só para você, e são seis espécies para colecionar.",
      "modes.kicker": "Modos",
      "modes.title": "Três jeitos de jogar",
      "m1.title": "Clássico",
      "m1.text": "Cinco níveis, do Fácil ao Mestre, ou deixe a Surpresa escolher. 3 dicas e 3 erros por partida.",
      "m2.title": "Desafio do dia",
      "m2.text": "Um puzzle novo por dia, o mesmo para todos. Muda à meia-noite, no seu horário.",
      "m3.title": "Zen",
      "m3.text": "Puzzles fáceis, sem relógio e sem limites. Só você e o tabuleiro.",
      "gallery.kicker": "Imagens",
      "gallery.title": "Por dentro do jogo",
      "shot.1": "O tabuleiro no Loft ao entardecer",
      "shot.2": "Uma dica à noite",
      "shot.3": "Parabéns: um saquinho novo para o bonsai",
      "shot.4": "O menu inicial",
      "shot.5": "O menu inicial no Loft à noite",
      "gallery.close": "Fechar",
      "trailer.kicker": "Trailer",
      "trailer.title": "Veja em movimento",
      "final.title": "Faça uma pausa. Jogue um sudoku.",
      "final.text": "O Kyu Sudoku está disponível para Meta Quest 3, Meta Quest 3S e Meta Quest Pro.",
      "footer.made": "Feito com carinho pela Melted Studio, no Brasil.",
      "footer.privacy": "Política de privacidade",
      "footer.contact": "Contato",
      "footer.tm": "Meta, Meta Quest e Meta Horizon são marcas da Meta Platforms, Inc. Este site não tem vínculo com a Meta."
    },
    es: {
      "meta.title": "Kyu Sudoku · Sudoku sin prisa, para Meta Quest",
      "meta.desc": "Un sudoku acogedor para Meta Quest. Juega en tu sala en realidad mixta o en un loft tranquilo al atardecer. Puzles infinitos, pistas que enseñan y un bonsái que crece contigo.",
      "privacy.metaTitle": "Política de privacidad · Kyu Sudoku",
      "skip": "Saltar al contenido",
      "nav.features": "Características",
      "nav.screens": "Imágenes",
      "nav.privacy": "Privacidad",
      "nav.home": "Kyu Sudoku",
      "hero.title": "Sudoku sin prisa.",
      "hero.text": "Un sudoku acogedor para Meta Quest. Juega en tu propia sala, en realidad mixta, o en un loft tranquilo al atardecer. Toca la casilla, toca el número.",
      "hero.cta": "Disponible en la Meta Horizon Store",
      "hero.logoAlt": "Logo de Kyu Sudoku",
      "hero.boardAlt": "La bandeja de madera de Kyu Sudoku con un puzle en curso",
      "fact.1": "Puzles infinitos, siempre con solución única",
      "fact.2": "Sin adivinar: la lógica siempre basta",
      "fact.3": "Funciona sin internet",
      "fact.4": "English, Português, Español",
      "name.kicker": "El nombre",
      "name.nine": "kyu · nueve",
      "name.rest": "kyu · descanso",
      "name.title": "Nueve, y una pausa",
      "name.text1": "En japonés, 九 (kyu) es nueve: nueve números, nueve filas, nueve columnas, nueve bloques. Y 休, que también se lee kyu, significa descanso.",
      "name.text2": "De ahí nació la idea: un sudoku para descansar la mente, sin prisa. Cada puzle se crea al momento, y cada bonsái es solo tuyo.",
      "feat.kicker": "Hecho para relajarse",
      "feat.title": "Tranquilo, táctil, a tu manera",
      "f1.title": "Tu sala o un loft tranquilo",
      "f1.text": "La bandeja de madera aparece frente a ti, en realidad mixta. O cambia tu sala por un loft al atardecer o de noche, con la ciudad afuera.",
      "f2.title": "Toca la casilla, toca el número",
      "f2.text": "Juega con las manos o con los controles. Mueve la bandeja por sus asas y cambia su tamaño con ambas manos. Incluye modo para zurdos.",
      "f3.title": "Pistas que enseñan",
      "f3.text": "La bombilla no te da la respuesta de inmediato. Primero te muestra dónde mirar y por qué; después, solo si quieres, el número.",
      "f4.title": "Un bonsái que crece contigo",
      "f4.text": "Tu primera victoria de cada día te da una bolsita de semillas. Sacúdela sobre tu árbol y míralo crecer. Cada bonsái se genera solo para ti, y hay seis especies para coleccionar.",
      "modes.kicker": "Modos",
      "modes.title": "Tres formas de jugar",
      "m1.title": "Clásico",
      "m1.text": "Cinco niveles, de Fácil a Maestro, o deja que Sorpresa elija. 3 pistas y 3 errores por partida.",
      "m2.title": "Desafío del día",
      "m2.text": "Un puzle nuevo cada día, el mismo para todos. Cambia a medianoche, en tu hora local.",
      "m3.title": "Zen",
      "m3.text": "Puzles fáciles, sin reloj y sin límites. Solo tú y el tablero.",
      "gallery.kicker": "Imágenes",
      "gallery.title": "Un vistazo al juego",
      "shot.1": "El tablero en el Loft al atardecer",
      "shot.2": "Una pista de noche",
      "shot.3": "¡Bien hecho!: una bolsita nueva para el bonsái",
      "shot.4": "El menú de inicio",
      "shot.5": "El menú de inicio en el Loft de noche",
      "gallery.close": "Cerrar",
      "trailer.kicker": "Tráiler",
      "trailer.title": "Míralo en movimiento",
      "final.title": "Tómate un respiro. Juega un sudoku.",
      "final.text": "Kyu Sudoku está disponible para Meta Quest 3, Meta Quest 3S y Meta Quest Pro.",
      "footer.made": "Hecho con cariño por Melted Studio, en Brasil.",
      "footer.privacy": "Política de privacidad",
      "footer.contact": "Contacto",
      "footer.tm": "Meta, Meta Quest y Meta Horizon son marcas de Meta Platforms, Inc. Este sitio no está afiliado a Meta."
    }
  };

  var LANGS = ["en", "pt", "es"];
  var KEY = "kyu.site.lang";

  function pick() {
    var q = new URLSearchParams(location.search).get("lang");
    if (LANGS.indexOf(q) >= 0) return q;
    try {
      var saved = localStorage.getItem(KEY);
      if (LANGS.indexOf(saved) >= 0) return saved;
    } catch (e) { /* sem armazenamento: segue pelo navegador */ }
    var list = navigator.languages || [navigator.language || "en"];
    for (var i = 0; i < list.length; i++) {
      var code = String(list[i]).slice(0, 2).toLowerCase();
      if (LANGS.indexOf(code) >= 0) return code;
    }
    return "en";
  }

  function apply(lang) {
    var dict = T[lang];
    document.documentElement.lang = lang === "pt" ? "pt-BR" : lang;
    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n")];
      if (v != null) el.textContent = v;
    });
    document.querySelectorAll("[data-i18n-alt]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n-alt")];
      if (v != null) el.setAttribute("alt", v);
    });
    document.querySelectorAll("[data-i18n-label]").forEach(function (el) {
      var v = dict[el.getAttribute("data-i18n-label")];
      if (v != null) el.setAttribute("aria-label", v);
    });
    var titleKey = document.body.getAttribute("data-title");
    if (titleKey && dict[titleKey]) document.title = dict[titleKey];
    var desc = document.querySelector('meta[name="description"]');
    if (desc && dict["meta.desc"] && document.body.getAttribute("data-page") === "home") desc.setAttribute("content", dict["meta.desc"]);
    // Politica: um artigo por idioma.
    document.querySelectorAll("[data-lang]").forEach(function (el) {
      el.hidden = el.getAttribute("data-lang") !== lang;
    });
    document.querySelectorAll(".langs button").forEach(function (b) {
      b.setAttribute("aria-pressed", String(b.getAttribute("data-set-lang") === lang));
    });
  }

  var current = pick();
  apply(current);
  document.querySelectorAll(".langs button").forEach(function (b) {
    b.addEventListener("click", function () {
      current = b.getAttribute("data-set-lang");
      try { localStorage.setItem(KEY, current); } catch (e) { /* ok */ }
      apply(current);
    });
  });

  // Galeria: abre a imagem grande numa janela por cima.
  var box = document.querySelector("dialog.lightbox");
  if (box && typeof box.showModal === "function") {
    var big = box.querySelector("img");
    document.querySelectorAll(".gallery [data-full]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        big.src = btn.getAttribute("data-full");
        big.alt = btn.querySelector("img").alt;
        box.showModal();
      });
    });
    box.querySelector("button").addEventListener("click", function () { box.close(); });
    box.addEventListener("click", function (e) { if (e.target === box) box.close(); });
  }

  // Trailer: a secao comeca escondida e so aparece se o arquivo existir (assets/media/trailer.mp4).
  var video = document.querySelector(".trailer video");
  if (video) {
    var show = function () { video.closest("section").hidden = false; };
    if (video.readyState >= 1) show();
    else video.addEventListener("loadedmetadata", show);
  }
})();
