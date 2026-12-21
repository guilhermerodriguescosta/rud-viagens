# Verificação de acessibilidade

Meta WCAG 2.1 AA. A inspeção parcial não certifica conformidade. Referências em [requisitos](../requirements-analysis/requirements.md) e [interações](interaction-spec.md).

## Verificado na prévia com Chromium
- [x] NFR1. As 5 propostas cabem em 360, 768 e 1440 px sem rolagem horizontal na abertura.
- [x] Guia e detalhes de bordo operados com Enter em 360 px. Os quatro vínculos de FR3 aparecem nas cinco opções. Imagens de detalhes carregaram sem erro observado.
- [x] NFR2. Fotos de bordo recebem endereço somente ao abrir o resumo, conforme inspeção do código.
- [x] FR2. À meia-noite de 01/01/2027 em Santos, ao recarregar, a amostra anterior sai e a temporada muda para 2027/2028.
- [x] FR5. Mensagens de contato geral, MSC e Costa sem navio ou roteiro. Nenhuma mensagem enviada.

## Antes de aplicar a vencedora
- [ ] Validar com leitor de tela, ampliação, foco após os atalhos, ordem de tabulação completa, nomes e alternativas de imagens.
- [ ] Medir contraste de texto e foco sobre cada recorte de foto, inclusive com zoom.
- [ ] Repetir NFR2 com volume dobrado e NFR3 com falha de foto, dados parciais e caracteres especiais. Verificar retorno e âncoras na página oficial após escolha.
