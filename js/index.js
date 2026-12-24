const themeToggle = document.getElementById("theme-toggle");
const themeIcon = document.getElementById("theme-icon");
const logo = document.getElementById("logo");
const favicon = document.getElementById("favicon");

// 1. Uma função cuida de tudo o que muda com o tema
function aplicarTema(tema) {
  const claro = tema === "light";

  document.documentElement.classList.toggle("light-theme", claro);
  themeIcon.src = claro ? "img/sun.svg" : "img/moon.svg";
  themeIcon.alt = ""; // ícone decorativo: quem fala é o botão
  logo.src = claro
    ? "img/logo-tecboard-preto.png"
    : "img/logo-tecboard-branco.png";
  favicon.href = claro
    ? "favicon-tecboard-preto.svg"
    : "favicon-tecboard-roxo.svg";
  themeToggle.setAttribute(
    "aria-label",
    claro ? "Ativar tema escuro" : "Ativar tema claro",
  );
}

// 2. Ao abrir: usa o tema salvo ou a preferência do sistema
const preferido = window.matchMedia("(prefers-color-scheme: light)").matches
  ? "light"
  : "dark";
let temaAtual = localStorage.getItem("tema") || preferido;
aplicarTema(temaAtual);

// 3. No clique: troca, aplica e salva
themeToggle.addEventListener("click", () => {
  temaAtual = temaAtual === "light" ? "dark" : "light";
  aplicarTema(temaAtual);
  localStorage.setItem("tema", temaAtual);
});
