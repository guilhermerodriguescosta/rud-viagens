// As fotos em destaque abrem a mesma sequência do álbum.
(() => {
  const fotos = [...document.querySelectorAll('[data-gallery] img')];
  for (const botao of document.querySelectorAll('button.pic')) {
    const foto = fotos.find(item => item.src === botao.querySelector('img').src);
    if (foto) botao.addEventListener('click', () => foto.click());
  }
})();
