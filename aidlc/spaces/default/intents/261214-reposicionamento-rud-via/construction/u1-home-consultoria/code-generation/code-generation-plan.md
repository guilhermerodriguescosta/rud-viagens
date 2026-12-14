# Plano de implementação — U1 Home e Consultoria

## Summary

- Builds: Home com Milhas em destaque, página de consultoria, menu responsivo e contato pelo WhatsApp.
- Touches: index.html, roteiros/consultoria-milhas.html, styles.css, script.js, módulo de contato e configuração de testes.
- Tests: 20 testes planejados no Playwright, entre testes de componentes e integração da jornada.

## Etapas

- [x] **Step 1. Preparar o ambiente de teste local.** Criar `package.json` e `package-lock.json` com Playwright como dependência de desenvolvimento, `playwright.config.mjs` e `tests/support/serve-static.mjs`. A prévia usa loopback, serve apenas as páginas públicas, scripts, estilos e ativos necessários, e é iniciada e encerrada pela suíte. Acrescentar à `.gitignore` apenas as exclusões para dependências e resultados locais de testes que não estejam cobertas. Instalar e verificar o runner antes dos testes executáveis. [US1.2, US3.1; NFR1.1, NFR3.1; infraestrutura da U1.]
- [x] **Step 2. Implementar a composição de contato.** Criar `contato-whatsapp.js` com a interface C6 `window.RUD_CONTATO.compor({ assunto, mensagem, rotulo })` e retorno `{ estado, href, rotulo }`. Reaproveitar o número oficial e validar os estados oferta, geral e indisponível. Integrar em `script.js` somente onde o módulo de contato estiver carregado e nos controles novos da U1, preservando o comportamento dos CTAs legados nas demais páginas. Os botões do percurso da U1 começam com texto de indisponibilidade e só ganham link após receberem um endereço válido. [US2.2, US3.1, US3.2; NFR3.2, NFR3.3; C6.]
- [x] **Step 3. Escrever e rodar os testes do componente de contato.** Criar `tests/u1-home-consultoria/contact.spec.mjs` com seis testes para endereço oficial, codificação de caracteres, assunto geral, ausência de mensagem específica, número inválido e ausência de dados necessários ao contato geral. Usar configuração de teste local. [US2.2, US3.1, US3.2; NFR3.2, NFR3.3.]
- [x] **Step 4. Implementar a home e o menu da U1.** Atualizar `index.html`, `styles.css` e o comportamento de menu em `script.js`. Apresentar milhas como primeiro destaque comercial, preservar as rotas e âncoras públicas e usar os três itens já navegáveis, Início, Milhas aéreas e Contato. Preparar a chamada de interesse para Rota das Milhas com “Em breve”. Preservar proporções, textos alternativos e créditos do acervo, cuidar da largura sem rolagem horizontal e atualizar títulos, descrições e FAQ conforme a modalidade combinada. Usar identificadores estáveis nos controles relevantes. [US1.1, US1.2, US2.2; NFR1.1, NFR1.2, NFR2.1, NFR2.2, NFR3.1; C3.]
- [x] **Step 5. Escrever e rodar os testes da home e do menu.** Criar `tests/u1-home-consultoria/home-menu.spec.mjs` com seis testes para destaque inicial, destinos e âncoras, abrir e fechar com foco, navegação com o menu compacto, interesse no curso e verificação visual automatizada da home em três perfis. [US1.1, US1.2, US2.2; NFR1.1, NFR1.2, NFR2.1, NFR3.1.]
- [x] **Step 6. Implementar a página de consultoria.** Atualizar `roteiros/consultoria-milhas.html` e, quando necessário, `styles.css`. Manter a rota existente e o retorno a Milhas. Apresentar diagnóstico, estratégia individual, encontro de aproximadamente 2h30 online ou presencial conforme combinado, acompanhamento até a primeira emissão, grupo e R$ 800,00. Exibir as condições junto ao CTA oficial, preservar a identidade e tornar visível o atendimento indisponível se o script falhar. [US2.1, US3.1; NFR1.1, NFR2.1, NFR3.1, NFR3.3.]
- [x] **Step 7. Escrever e rodar os testes de consultoria e integração.** Criar `tests/u1-home-consultoria/consultoria.spec.mjs` com seis testes da página para conteúdo e modalidade, condições da oferta, mensagem do CTA, retorno a Milhas, ausência de rolagem horizontal nos três perfis e proporção do escudo. Criar `tests/u1-home-consultoria/journey.spec.mjs` com dois testes de integração: home → consultoria → endereço de WhatsApp interceptado e cenário de script de contato bloqueado nas duas páginas, com texto de indisponibilidade e navegação interna funcional. Não enviar mensagens reais. [US1.1, US1.2, US2.1, US3.1; NFR1.1, NFR2.1, NFR3.1, NFR3.3.]
- [x] **Step 8. Verificar a U1 e registrar evidências.** Rodar o comando da suíte da U1, verificar a prévia em tela de celular e desktop e registrar os resultados e rotas. Gerar o resumo, a rastreabilidade e o manifesto dos arquivos alterados. A publicação do site não integra este plano. [US1.1, US1.2, US2.1, US2.2, US3.1, US3.2; NFR4.1.]

## Fontes

- [Desenho funcional](../functional-design/functional-spec.md), [componentes de interface](../functional-design/frontend-components.md) e [requisitos](../../../inception/requirements-analysis/requirements.md).
- [Contratos C3 e C6](../../../inception/contract-design/contract-summary.md), [desempenho](../nfr-design/performance-design.md), [segurança](../nfr-design/security-design.md) e [infraestrutura](../infrastructure-design/infrastructure-specification.md).
- [Plano das unidades](../../../inception/units-generation/unit-of-work.md), [mapa de histórias](../../../inception/units-generation/unit-of-work-story-map.md) e [instruções de teste](unit-test-instructions.md).

## Testing Contract

```json
{
  "version": 1,
  "methodology": "test-after",
  "source": "team",
  "ordering": "Implementamos cada unidade e, antes da revisão, executamos verificações manuais e automatizadas dos fluxos alterados.",
  "scope": "classic",
  "test_strategy": "standard",
  "project_type": "brownfield",
  "applicable_notes": [
    {
      "layer": "org",
      "text": "We treat tests as a first-class deliverable in every Bolt. The specific\nmethodology (TDD, BDD, ATDD, or classic test-after) is affirmed at\npractices-discovery and recorded in `team.md` under this heading with explicit\n`Methodology` and `Ordering` fields; Code Generation resolves those fields\nindependently from coverage, tooling, and scope notes.\n\nWhen no posture has been affirmed, our default per scope is:\n- **Methodology**: test-after\n- **Ordering**: implement each applicable testable layer, then write and run\n  that layer's tests.\n- `mvp`, `enterprise`, `feature`, `infra` add an 80% line-coverage\n  floor and CI execution before merge.\n- `bugfix`, `security-patch` add a targeted regression for the specific\n  bug/vulnerability and require the existing suite to remain green.\n- `express` uses the Minimal strategy: requirement-driven unit tests (one per\n  requirement, with a happy-path floor per component); existing tests remain\n  green.\n- `poc`, `refactor`, `workshop`, `classic` add no extra new-test floor and require the\n  existing suite to remain green.\n\nThe active `Test Strategy` still applies in every scope and determines test\nvolume/types. Scope floors are additive; they never reduce or replace the\nselected strategy.\n\nBuild and Test verifies defined coverage floors and affirmed quality targets;\nthey may not be weakened to make a step pass.\n\nAffirm a stricter posture in `team.md` if the team commits to one."
    },
    {
      "layer": "team",
      "text": "- **Methodology**: test-after\n- **Methodology evidence**: A entrevista confirmou que as verificações manuais e automatizadas vêm depois da implementação de cada unidade.\n- **Ordering**: Implementamos cada unidade e, antes da revisão, executamos verificações manuais e automatizadas dos fluxos alterados.\n- **Verificações manuais**: Abrimos a prévia local em desktop e celular e conferimos menu, links, âncoras, imagens e botão de WhatsApp, conforme o fluxo alterado.\n- **Automação**: Cobrimos os fluxos alterados de cada unidade. A ferramenta será definida no planejamento da implementação."
    }
  ],
  "obligations": {
    "strategy": "standard",
    "strategy_volume": [
      "Five to eight tests per component.",
      "Unit tests plus integration tests for key boundaries.",
      "Add E2E, performance, or security tests when requirements demand them."
    ],
    "scope_floor": [
      "Keep the existing test suite green.",
      "This scope adds no extra new-test floor beyond the selected test strategy."
    ],
    "combination_rule": "Apply every selected-strategy obligation and every scope-floor obligation; neither replaces the other, and a targeted scope regression may add the narrowest necessary test type beyond the strategy default."
  },
  "plan_profile": {
    "methodology": "test-after",
    "runner_step": "Verify the existing test runner/configuration and record the exact unit-scoped command.",
    "runner_ready_before_first_test": true,
    "testable_layers": [
      "Data model / database behavior",
      "Repository / data access",
      "Business logic",
      "API / endpoint",
      "Frontend behavior"
    ],
    "steps": [
      "Project structure and production configuration skeleton.",
      "Verify the existing test runner/configuration and record the exact unit-scoped command.",
      "Data model / database behavior - implement.",
      "Data model / database behavior - write and run its tests after implementation.",
      "Repository / data access - implement.",
      "Repository / data access - write and run its tests after implementation.",
      "Business logic - implement.",
      "Business logic - write and run its tests after implementation.",
      "API / endpoint - implement.",
      "API / endpoint - write and run its tests after implementation.",
      "Frontend behavior - implement.",
      "Frontend behavior - write and run its tests after implementation.",
      "Environment/build configuration.",
      "Documentation and traceability."
    ]
  },
  "input_sha256": "sha256:9a1a4b1635a80dd06dd845041a590e5123be3b3bbe8be19d6b76136517f4e5cb",
  "contract_sha256": "sha256:1e8d04d1b628e5dd56d0566cf2121ff634bc75511d817205b05bd9e2f6acbfcd"
}
```
