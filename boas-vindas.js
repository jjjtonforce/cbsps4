/*
  Lógica da tela de boas-vindas (#modalWelcome).
  Página independente — não é carregada pelo site (index.html na raiz vai direto para o
  onboarding "Qual é o seu pet?"). Ao concluir, redireciona para o catálogo em https://cobasi.delivery.
*/
(function () {
  'use strict';

  const CATALOGO_URL = 'https://cobasi.delivery';
  const TRANSICAO_MS = 300;

  const modal = document.getElementById('modalWelcome');
  const telas = modal ? Array.from(modal.querySelectorAll('.wel-tela')) : [];

  function telaAtiva() {
    return telas.find((tela) => tela.style.display !== 'none') || null;
  }

  function mostrarTela(n, animar) {
    telas.forEach((tela) => {
      const ativa = Number(tela.dataset.wel) === n;
      tela.style.display = ativa ? 'flex' : 'none';
      if (!ativa) return;
      tela.classList.remove('is-anim');
      if (animar) {
        void tela.offsetWidth; // reinicia a animação CSS
        tela.classList.add('is-anim');
      }
    });

    if (!modal) return;
    modal.setAttribute('data-tela', n);
    if (animar) {
      modal.removeAttribute('data-anim');
      void modal.offsetWidth;
      modal.setAttribute('data-anim', n);
    }
  }

  function irParaProximaTela() {
    const atual = telaAtiva();
    if (!atual) return;
    const proxima = Number(atual.dataset.wel) + 1;
    atual.classList.add('is-out');
    setTimeout(() => {
      atual.classList.remove('is-out');
      mostrarTela(proxima, true);
    }, TRANSICAO_MS);
  }

  function concluirEIrParaCatalogo() {
    if (modal) modal.classList.add('is-exit');
    setTimeout(() => {
      window.location.href = CATALOGO_URL;
    }, TRANSICAO_MS);
  }

  function bindAcoes() {
    document.querySelectorAll('[data-acao="proxima-tela"]').forEach((btn) => {
      btn.addEventListener('click', irParaProximaTela);
    });
    document.querySelectorAll('[data-acao="concluir"]').forEach((btn) => {
      btn.addEventListener('click', concluirEIrParaCatalogo);
    });
  }

  function iniciar() {
    bindAcoes();
    mostrarTela(1, true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', iniciar);
  } else {
    iniciar();
  }
})();
