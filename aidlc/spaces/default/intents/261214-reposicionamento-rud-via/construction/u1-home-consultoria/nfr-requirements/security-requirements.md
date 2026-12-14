# Segurança e tratamento de falhas — U1

A home e a página de consultoria são conteúdo público estático. O formulário é enviado pela equipe após o início da conversa. A U1 não adiciona autenticação, persistência de dados de clientes, envio automático de mensagens ou integração de análise de tráfego.

| ID | Requisito verificável | Evidência |
| --- | --- | --- |
| NFR3.2 | Os controles internos usam destinos do mapa de navegação, e as chamadas de atendimento usam HTTPS no destino oficial. O texto editorial é codificado uma vez e as chamadas não enviam valores coletados do visitante. | Validar links internos e interceptar o destino externo no percurso de consultoria e no de interesse no curso. Conferir protocolo, destino oficial e mensagem decodificada. |
| NFR3.3 | A função compartilhada distingue contato da oferta, geral e indisponível. Se a mensagem específica não estiver disponível, oferecer contato geral com rótulo próprio quando válido. Se o destinatário oficial estiver inválido ou a função falhar, mostrar indisponibilidade em texto. | Testar mensagem específica, ausência de mensagem da oferta e destinatário inválido. Conferir rótulo e presença ou ausência de link acionável. |

O risco principal é orientar o visitante para uma conversa errada ou mostrar um botão sem destino. A mensagem só é enviada por decisão do visitante no WhatsApp. A prévia automatizada intercepta a abertura, sem iniciar uma conversa real. Os requisitos detalham o link navegável de NFR3 e o contrato C6, em conjunto com FR3 e FR9.

[Desenho funcional](../functional-design/functional-spec.md) · [Requisitos](../../../inception/requirements-analysis/requirements.md) · [Contrato C6](../../../inception/contract-design/contract-summary.md#c6--abertura-de-atendimento-no-whatsapp)
