# Decisões de tecnologia — U4 Aventuras e Catálogo

| Área | Escolha | Justificativa |
| --- | --- | --- |
| Interface | HTML em pt-BR, CSS responsivo e JavaScript nativo. | Preserva rotas e âncoras existentes e permite reutilizar os componentes atuais. |
| Conteúdo | Fonte local de destinos de C5, com seleção por chave na home. | A retirada editorial atualiza home e catálogo pela mesma fonte. |
| Atendimento | Compositor C6 e links HTTPS acionados pelo navegador. | Centraliza destinatário e composição, com os estados já adotados no site. |
| Verificação | Playwright e Chromium na prévia estática local, mais conferência visual desktop e móvel. | Reaproveita o ambiente de testes das unidades anteriores e permite inspecionar toque, teclado e rede. |
| Publicação | Hospedagem estática existente. | A entrega continua composta por arquivos estáticos. A verificação do gatilho de publicação pertence à etapa de entrega. |

A escala e a disponibilidade da hospedagem continuam associadas à plataforma existente. A U4 verifica a degradação da interface diretamente em prévia. Não há serviço novo que exija metas de capacidade, recuperação de dados ou rastreamento distribuído.

## Sources

- [Desenho funcional da U4](../functional-design/functional-spec.md)
- [Requisitos do projeto](../../../inception/requirements-analysis/requirements.md)
- [Contratos de integração](../../../inception/contract-design/contract-summary.md)
- [Plano das unidades e decisão de desempenho](../../../inception/units-generation/unit-of-work.md)
- [Tecnologias inventariadas no site](../../../../../codekb/rud-viagens/technology-stack.md)
