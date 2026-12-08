/*
 * "Início" volta para a página por onde a pessoa entrou no site.
 * Quem chega direto numa página de serviço (ex.: anúncio para /realidade-virtual) e depois
 * navega por Projetos ou pelos cases, ao clicar em "Início" volta ao topo dessa página.
 * Quem entra por qualquer outra página continua indo para a home.
 * Guarda só o caminho da página de entrada, na sessão desta aba (sessionStorage); nada pessoal.
 */
(function () {
  "use strict";
  var KEY = "melted_inicio";
  var SERVICOS = ["/realidade-virtual", "/realidade-aumentada", "/telas-interativas", "/locacao-oculos-vr"];
  try {
    var path = location.pathname.replace(/\.html$/, "").replace(/\/+$/, "") || "/";
    var base = path.indexOf("/previa") === 0 ? "/previa" : "";   /* link de prévia */
    var rel = path.slice(base.length) || "/";
    var veioDeFora = true;
    try { veioDeFora = !document.referrer || new URL(document.referrer).host !== location.host; } catch (e) {}
    if (veioDeFora) sessionStorage.setItem(KEY, SERVICOS.indexOf(rel) > -1 ? rel : "/");
    var inicio = sessionStorage.getItem(KEY);
    if (!inicio || inicio === "/" || inicio === rel) return;
    Array.prototype.forEach.call(document.querySelectorAll("a[href]"), function (a) {
      var h = a.getAttribute("href");
      if ((h === "/" || h === base + "/") && a.textContent.trim() === "Início") a.setAttribute("href", base + inicio);
    });
  } catch (e) { /* nunca quebrar a página */ }
})();
