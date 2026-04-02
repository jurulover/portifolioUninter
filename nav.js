/* ============================================================
   PORTFÓLIO - Bruno dos Santos Marques Godoys
   nav.js — Lógica compartilhada: tema e menu hambúrguer
   ============================================================ */

/* === Alternância de tema claro/escuro === */
function initTheme() {
  const btn = document.getElementById('theme-toggle');
  // Recupera preferência salva no localStorage
  const saved = localStorage.getItem('theme');
  if (saved === 'light') {
    document.body.classList.add('light-mode');
    btn.textContent = '🌙';
  } else {
    btn.textContent = '☀️';
  }

  // Ao clicar, alterna o tema e salva a preferência
  btn.addEventListener('click', function () {
    document.body.classList.toggle('light-mode');
    const isLight = document.body.classList.contains('light-mode');
    localStorage.setItem('theme', isLight ? 'light' : 'dark');
    btn.textContent = isLight ? '🌙' : '☀️';
  });
}

/* === Menu hambúrguer responsivo === */
function initHamburger() {
  const btn = document.querySelector('.hamburger');
  const links = document.querySelector('.nav-links');

  if (!btn || !links) return;

  btn.addEventListener('click', function () {
    const isOpen = links.classList.toggle('open');
    // Acessibilidade: indica estado do menu
    btn.setAttribute('aria-expanded', isOpen);
  });

  // Fecha o menu ao clicar em qualquer link
  links.querySelectorAll('a').forEach(function (link) {
    link.addEventListener('click', function () {
      links.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });
}

/* === Marca o link ativo na nav conforme a página atual === */
function markActiveNav() {
  const current = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(function (a) {
    const href = a.getAttribute('href');
    if (href === current) {
      a.classList.add('active');
    }
  });
}

/* === Inicializa tudo ao carregar o DOM === */
document.addEventListener('DOMContentLoaded', function () {
  initTheme();
  initHamburger();
  markActiveNav();
});
