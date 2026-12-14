# Justificativa da sequência e riscos

O primeiro Bolt, uma rodada de construção com resultado funcionando, entrega a menor jornada integrada: home, consultoria e WhatsApp. Isso verifica cedo o atendimento e as regras compartilhadas. Entre cruzeiros e passagens, que começam sobre a mesma base, o briefing prioriza cruzeiros. A escolha também permite exercitar cedo os botões gerados por script. Aventuras fica por último porque verifica o conjunto integrado.

A ordem U1 → U2 → U3 → U4 respeita as dependências. O avanço serial segue as práticas da equipe, reduz a disputa pelos mesmos trechos da home e simplifica a revisão de cada prévia.

## Risk Assessment

| Risco | Probabilidade | Impacto | Tratamento |
| --- | --- | --- | --- |
| Cartões de cruzeiros com link incompleto ou mensagem errada | Média | Alto | Carregar a função compartilhada antes dos cartões e verificar as três respostas de atendimento na U2. |
| Menu fora da ordem ou com destinos indisponíveis | Média | Alto | Cada unidade adiciona apenas destinos utilizáveis. U4 verifica a ordem e os links de todos os itens. |
| Home e catálogo divergirem após retirada de roteiro | Média | Alto | Compartilhar a lista de entradas válidas. Testar lista completa, retirada e lista vazia na U4. |
| Confusão entre experiência futura e roteiro ativo de São Sebastião | Média | Médio | Distinguir rótulos, rotas, disponibilidade e mensagens em U3 e revalidar na U4. |
| Carregamento móvel degradado | Média | Médio | Preservar o acervo, conferir falhas e tratamento de imagens em U4. |
| Navegador de testes indisponível em U1 | Média | Alto | Preparar o Playwright e executar a jornada antes de declarar a unidade verificada. |
| Envio disparar publicação | Baixa | Alto | Integrar localmente e verificar a origem de publicação antes de qualquer envio autorizado. |

[Requisitos](../requirements-analysis/requirements.md) · [Dependências](../units-generation/unit-of-work-dependency.md) · [Contratos](../contract-design/contract-summary.md)
