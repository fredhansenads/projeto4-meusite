// Aplica a preferência antes de carregar o CSS, evitando a troca visual tardia.
(function () {
  const raiz = document.documentElement;
  const chave = 'santus-tema';
  const preferenciaSistema = window.matchMedia('(prefers-color-scheme: dark)');
  let escolhaSalva = null;

  try {
    const valor = localStorage.getItem(chave);
    if (valor === 'claro' || valor === 'escuro') escolhaSalva = valor;
  } catch {
    // A troca de tema continua funcionando se o armazenamento estiver bloqueado.
  }

  function aplicarTema(tema) {
    raiz.dataset.tema = tema;
    const botao = document.querySelector('.botao-tema');
    if (botao) {
      const escuro = tema === 'escuro';
      botao.setAttribute('aria-pressed', String(escuro));
      botao.title = escuro ? 'Ativar tema claro' : 'Ativar tema escuro';
    }
  }

  aplicarTema(escolhaSalva || (preferenciaSistema.matches ? 'escuro' : 'claro'));

  document.addEventListener('DOMContentLoaded', function () {
    const botao = document.querySelector('.botao-tema');
    if (!botao) return;

    aplicarTema(raiz.dataset.tema);
    botao.hidden = false;
    botao.addEventListener('click', function () {
      escolhaSalva = raiz.dataset.tema === 'escuro' ? 'claro' : 'escuro';
      aplicarTema(escolhaSalva);
      try {
        localStorage.setItem(chave, escolhaSalva);
      } catch {
        // A escolha vale nesta página mesmo quando não pode ser salva.
      }
    });
  });

  preferenciaSistema.addEventListener('change', function (evento) {
    if (!escolhaSalva) aplicarTema(evento.matches ? 'escuro' : 'claro');
  });
})();
