# Desenho de segurança e integridade — U4

| Requisito | Solução e validação |
| --- | --- |
| NFR3.2 | Home e catálogo usam o mesmo filtro dos campos obrigatórios e da rota interna de roteiro de C5. A identidade vem do nome do arquivo da rota. Uma duplicata posterior não gera cartão. Montar texto editorial com nós de texto e aceitar atributos de rota e mídia somente de caminhos esperados. Em prévia, verificar casos inválidos, duplicados e texto editorial com marcação literal. |
| NFR3.3 | Resolver os CTAs de oferta pelo compositor C6, com âncoras HTTPS disponíveis apenas quando houver destino utilizável. Interceptar a ativação dos CTAs de consultoria, treinamento, cruzeiros por companhia, passagens, aventuras e roteiro sob medida. Conferir host, destinatário oficial e texto editorial decodificado. O navegador só abre a conversa após ativação explícita e o site não registra envio. |
| NFR3.4 | No catálogo vazio ou indisponível, manter navegação e aviso visível. Solicitar contato geral ao C6 e renderizar rótulo e link quando disponíveis. Se o compositor faltar, lançar erro ou retornar indisponível, renderizar somente o texto de estado. Exercitar os quatro resultados em prévia. |

## Sources

- [Requisitos de desempenho e interface](../nfr-requirements/performance-requirements.md)
- [Requisitos de segurança e integridade](../nfr-requirements/security-requirements.md)
- [Decisões de tecnologia](../nfr-requirements/tech-stack-decisions.md)
- [Desenho funcional da U4](../functional-design/functional-spec.md)
- [Contratos de integração C3, C4, C5 e C6](../../../inception/contract-design/contract-summary.md)
