# Plano de entrega

Cada Bolt é uma rodada de construção que termina com uma parte do site funcionando em prévia local. Haverá uma rodada por unidade, com testes após a implementação e revisão antes da integração em `master` local.

## Work Streams

| Ordem | Entrega | Depende de | Escopo e porte |
| --- | --- | --- | --- |
| 1 | U1 · Home e milhas | Site atual | Home, menu, consultoria e contato. Grande. FR1–FR4 e FR9. |
| 2 | U2 · Cruzeiros | U1 | Destaque, página e botões das companhias. Médio. FR1, FR2, FR5 e FR9. |
| 3 | U3 · Passagens e São Sebastião | U1 | Cotação, experiência futura e distinção do roteiro atual. Médio. FR1, FR2, FR6, FR7 e FR9. |
| 4 | U4 · Aventuras e catálogo | U1, U2 e U3 | Destaques, catálogo e verificação integrada. Médio. FR1, FR2, FR8 e FR9. |

## Implementation Sequence

### Bolt 1 — Home e consultoria de milhas

- **Hipótese.** A base atual permite navegar da home até a consultoria e iniciar o atendimento correto.
- **Concluído quando.** Funcionam os primeiros itens do menu, o menu compacto, o destaque de milhas, a página com preço e acompanhamento até a primeira emissão e o contato de interesse no treinamento. Os testes rodam em navegador com a abertura externa interceptada.
- **Demonstração.** Abrir a home, entrar pela página existente da consultoria e acionar “Quero contratar minha consultoria”. Essa é a menor entrega integrada e depende das rotas, do acervo, do número oficial e do ambiente de automação local.

### Bolt 2 — Cruzeiros

- **Hipótese.** Os cartões de companhias chegam ao documento com o botão completo ou com o estado de contingência.
- **Concluído quando.** Funcionam o item de menu, o destaque, a página existente, as âncoras e as galerias. Verificar o carregamento dos scripts e os estados de contato por oferta, contato geral e atendimento indisponível.
- **Demonstração.** Ir da home a uma companhia e conferir o rótulo e o destino do atendimento.

### Bolt 3 — Passagens e São Sebastião

- **Hipótese.** O visitante consegue cotar um voo e distinguir o anúncio futuro do roteiro ativo.
- **Concluído quando.** Passagens e Experiências aparecem nas suas posições no menu. A cotação usa a mensagem esperada. A experiência futura mostra “Em breve” sem ação comercial. O roteiro ativo preserva a rota e tem rótulo e mensagem próprios.
- **Demonstração.** Abrir a cotação, visitar a seção da experiência futura e localizar a oferta distinta no catálogo.

### Bolt 4 — Aventuras e catálogo

- **Hipótese.** A home e o catálogo usam as mesmas entradas válidas, e a navegação final preserva os fluxos anteriores.
- **Concluído quando.** A home mostra os três destaques na ordem aprovada com o acervo completo. Retirar um destaque mantém os demais na ordem e o acesso ao catálogo. Catálogo vazio mostra aviso e contato geral. Conferir a ordem do menu e das seções, rotas, teclado, responsividade, títulos e descrições, imagens e créditos. Registrar a checagem móvel final da home, inclusive falhas de recursos e tratamento das imagens.
- **Demonstração.** Usar o menu completo, abrir um roteiro e o catálogo e, com dados de teste, demonstrar a retirada de um destaque e o catálogo vazio.

## Detailed Analysis Summary

As quatro unidades compartilham cinco componentes e seis contratos. Nove histórias têm unidade responsável. O percurso inicial valida navegação, conteúdo, mídia e contato. Cruzeiros e passagens podem funcionar isoladamente sobre U1. A última entrega integra os percursos e a apresentação do catálogo.

## Workflow Visualization

```mermaid
flowchart LR
  B1[Home e milhas] --> B2[Cruzeiros]
  B2 --> B3[Passagens e experiência]
  B3 --> B4[Aventuras e catálogo]
```

Em texto, a revisão segue da home e milhas para cruzeiros, depois passagens e experiência e termina com aventuras e catálogo.

## Success Criteria

- Cada unidade passa por testes manuais em prévia de desktop e celular e por automação dos fluxos que altera, antes da integração local.
- A U1 introduz Playwright e demonstra a jornada em navegador. As unidades ampliam a suíte com testes de lógica, integração ou navegação conforme os componentes alterados.
- O comando da suíte completa será apresentado para aprovação quando for executável. O repositório não possui hoje um comando que já verifique a jornada. Os cliques externos são interceptados nos testes.
- A publicação no domínio público tem decisão separada.

## Sources

- [Requisitos](../requirements-analysis/requirements.md), [histórias](../user-stories/stories.md) e [mapa visual](../refined-mockups/mockups.md).
- [Componentes](../domain-design/components.md), [unidades](../units-generation/unit-of-work.md), [dependências](../units-generation/unit-of-work-dependency.md) e [mapa de histórias](../units-generation/unit-of-work-story-map.md).
- [Contratos](../contract-design/contract-summary.md), [práticas](../practices-discovery/team-practices.md) e [decisão de automação](delivery-planning-questions.md).
