const botaoMenu = document.querySelector('.botao-menu');
const menuPrincipal = document.querySelector('#menu-principal');

if (botaoMenu && menuPrincipal) {
  const cabecalho = botaoMenu.closest('header');

  function atualizarMenu(aberto) {
    botaoMenu.setAttribute('aria-expanded', String(aberto));
    botaoMenu.textContent = aberto ? 'Fechar menu' : 'Abrir menu';
  }

  botaoMenu.addEventListener('click', function () {
    const estaAberto = botaoMenu.getAttribute('aria-expanded') === 'true';
    atualizarMenu(!estaAberto);
  });

  cabecalho.addEventListener('keydown', function (evento) {
    const estaAberto = botaoMenu.getAttribute('aria-expanded') === 'true';

    if (evento.key === 'Escape' && estaAberto && botaoMenu.offsetWidth > 0) {
      atualizarMenu(false);
      botaoMenu.focus();
    }
  });

  cabecalho.classList.add('menu-pronto');
}
