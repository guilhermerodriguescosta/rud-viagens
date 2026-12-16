# Requisitos de segurança e integridade da interface — U4

| ID | Requisito verificável | Evidência esperada |
| --- | --- | --- |
| NFR3.2 | Home e catálogo exibem apenas entradas válidas da fonte compartilhada. O cartão usa texto editorial como texto e aceita somente uma rota interna de roteiro com chave única. | Inserir registro malformado, rota externa, duplicata e texto com marcação na prévia. Verificar ausência de cartão inválido, uma entrada por chave e exibição literal do texto válido. |
| NFR3.3 | Todos os CTAs de oferta verificados usam o destinatário oficial do compositor C6 com mensagem específica. A navegação HTTPS ao WhatsApp parte de ação explícita. A página não coleta respostas ou confirma envio. | Interceptar a saída dos botões de consultoria, treinamento, cruzeiros, passagens e aventuras, incluindo o roteiro de São Sebastião. Conferir rótulo, endereço e mensagem decodificada sem enviar. Incluir os botões por companhia em Cruzeiros. |
| NFR3.4 | Com catálogo vazio, oferecer o contato geral quando houver endereço válido. Em indisponibilidade, ausência ou falha do compositor, apresentar “Atendimento indisponível” como texto. | Testar catálogo vazio e simular indisponibilidade, script ausente e erro na composição. Conferir aviso, ausência de link inválido e preservação da navegação interna. |

Home e catálogo são públicos. A U4 usa conteúdo editorial local e não introduz autenticação, persistência de dados de visitantes ou segredos de produção. O atendimento ocorre no serviço externo depois que o visitante decide abrir o link.

## Sources

- [Desenho funcional da U4](../functional-design/functional-spec.md)
- [Requisitos do projeto](../../../inception/requirements-analysis/requirements.md)
- [Contratos de integração](../../../inception/contract-design/contract-summary.md)
- [Plano das unidades e decisão de desempenho](../../../inception/units-generation/unit-of-work.md)
