# Componentes lógicos — U4 Aventuras e Catálogo

| Componente | Dependência | Comportamento em falha |
| --- | --- | --- |
| Home e menu | HTML estático, CSS responsivo e controle de menu existente | A navegação por rotas e âncoras permanece disponível. A visualização dinâmica dos cartões pode degradar quando a fonte falha. |
| Fonte de destinos | Dados editoriais estáticos | Entrada ausente ou inválida é excluída das duas superfícies. Uma falha da fonte deixa o atalho direto para o catálogo. |
| Seleção de destaques | Lista validada e ordem editorial da home | Mostra os destaques válidos restantes, sem substituir um ausente por outro destino. |
| Catálogo e cartões | Lista validada e rotas públicas | Lista vazia ou indisponível apresenta aviso com contato geral, quando disponível. Falha de mídia preserva nome, descrição e navegação. |
| Contato | Compositor compartilhado e navegador | Falha do compositor afeta somente a ação de contato. A pessoa decide se envia a mensagem após abrir o WhatsApp. |
| Hospedagem estática | Infraestrutura já usada pelas demais unidades | A U4 registra a evidência de carregamento em prévia local. |

## Sources

- [Requisitos de desempenho e interface](../nfr-requirements/performance-requirements.md)
- [Requisitos de segurança e integridade](../nfr-requirements/security-requirements.md)
- [Decisões de tecnologia](../nfr-requirements/tech-stack-decisions.md)
- [Desenho funcional da U4](../functional-design/functional-spec.md)
- [Contratos de integração C3, C4, C5 e C6](../../../inception/contract-design/contract-summary.md)
