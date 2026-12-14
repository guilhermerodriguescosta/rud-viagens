(function () {
  const numeroOficial = '5519999287766';
  const mensagemGeral = 'Olá! Quero falar com a Rud Viagens.';
  const assuntosDeOferta = new Set([
    'consultoria', 'treinamento', 'cruzeiros', 'passagens', 'aventuras',
    'roteiro_sao_sebastiao'
  ]);

  function textoUtilizavel(valor) {
    return typeof valor === 'string' && valor.trim().length > 0;
  }

  function compor({ assunto, mensagem, rotulo } = {}) {
    const indisponivel = {
      estado: 'indisponivel',
      href: null,
      rotulo: 'Atendimento indisponível'
    };
    if (!/^[1-9][0-9]{7,14}$/.test(numeroOficial)) return indisponivel;

    const oferta = assuntosDeOferta.has(assunto)
      && textoUtilizavel(mensagem)
      && textoUtilizavel(rotulo);
    const texto = oferta ? mensagem : mensagemGeral;
    if (!textoUtilizavel(texto)) return indisponivel;

    const termos = new URLSearchParams({ text: texto });
    return {
      estado: oferta ? 'oferta' : 'geral',
      href: `https://wa.me/${numeroOficial}?${termos}`,
      rotulo: oferta ? rotulo : 'Falar com a Rud Viagens'
    };
  }

  window.RUD_CONTATO = { compor };
})();
