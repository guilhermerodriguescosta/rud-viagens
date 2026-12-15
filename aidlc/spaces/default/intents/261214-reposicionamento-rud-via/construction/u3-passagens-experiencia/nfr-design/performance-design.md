# Desenho de desempenho e qualidade da interface da U3

| Requisito | Solução e verificação |
| --- | --- |
| NFR1.1 | Compor as novas seções no fluxo do HTML e reutilizar os estilos responsivos. Em home, catálogo e detalhe, conferir a leitura e comparar a largura do conteúdo com a da janela em 360, 768 e 1280 CSS px. |
| NFR1.2 | Reutilizar o menu compacto com botão nativo, estado expandido e foco visível. Conferir por toque e teclado a abertura, a seleção de destino e o fechamento com Escape. |
| NFR2.1 | Reusar o acervo, manter a proporção do escudo e conferir paleta, textos alternativos informativos e créditos pertinentes. |
| NFR2.2 | Informar dimensões das imagens quando disponíveis e usar carregamento sob demanda para imagens fora da primeira tela quando aplicável. Bloquear uma imagem nova na prévia e verificar a leitura e o acesso pelo link correspondente. |
| NFR3.1 | Conferir no HTML os títulos e descrições próprios. Conferir o nome da oferta ativa no cartão, no cabeçalho e nos metadados do detalhe. |
| NFR3.2 | Manter no HTML os identificadores `passagens`, `experiencia-litoral-norte` e `experiencias`. Com JavaScript desabilitado, abrir diretamente as três âncoras, o detalhe público e o retorno estático ao catálogo. Com JavaScript habilitado, seguir também o cartão gerado no catálogo até o detalhe. |
| NFR4.1 | Na prévia local, abrir a home no topo em uma janela de 360 × 800 CSS px com cache desabilitado durante a captura. Conferir a primeira tela antes de rolar. Depois, percorrer as seções e verificar que as solicitações dos recursos da U3, inclusive as imagens ativadas pela rolagem, terminam sem falhas. Registrar janela, página, resultado e eventuais falhas. A U4 registra a checagem da home integrada. |

A janela de 360 × 800 CSS px é o perfil proposto para tornar a verificação da U3 reproduzível.

## Sources

- [Requisitos de interface](../nfr-requirements/performance-requirements.md)
- [Requisitos de segurança](../nfr-requirements/security-requirements.md)
- [Decisões de tecnologia](../nfr-requirements/tech-stack-decisions.md)
- [Desenho funcional](../functional-design/functional-spec.md)
- [Contratos de integração](../../../inception/contract-design/contract-summary.md)
