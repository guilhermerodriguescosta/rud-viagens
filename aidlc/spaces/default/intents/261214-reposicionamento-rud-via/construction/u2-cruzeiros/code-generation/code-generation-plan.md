# Plano de geração de código — U2 Cruzeiros

## Summary

- Builds: destaque e navegação de Cruzeiros na home, atualização da página e das galerias existentes, e atendimento da oferta e das companhias pelo canal oficial.
- Touches: `index.html`, `styles.css`, `script.js`, `roteiros/cruzeiros.html`, `roteiros/cruzeiros.css`, `roteiros/cruzeiros.js` e testes Playwright.
- Tests: 20 cenários planejados, com 18 testes de componentes e dois percursos integrados, além da regressão da U1.

## Etapas de implementação

- [x] **Step 1. Confirmar a base e a configuração de testes.** Conferir os consumidores de `script.js`, `RUD_CATALOG.cruiseCompanies` e `RUD_CONTATO.compor`, e verificar as rotas, os créditos e o contrato de contato antes de editar. Reusar `playwright.config.mjs` e `tests/support/serve-static.mjs`. Rodar a suíte da U1 como linha de base com `npx --no-install playwright test tests/u1-home-consultoria/`. [US1.2, US3.2, C1, C4, C6]
- [x] **Step 2. Implementar menu e destaque em `index.html` e `styles.css`.** Acrescentar Cruzeiros entre Milhas e Contato e um destaque em `#cruzeiros` logo depois de Milhas. Reusar imagem pertinente do acervo com texto alternativo, proporção, crédito quando aplicável e carregamento sob demanda fora da primeira tela. Incluir a ligação direta à página interna e o CTA da oferta. Explicar navio, cabine, roteiro e contratação, condicionando qualquer afirmação de equivalência de preço a tarifa, disponibilidade e condições equivalentes. [US1.1, US1.2, US2.3, US3.2, FR1, FR2, FR5, FR9, NFR1.1, NFR2.1, NFR3.1]
- [x] **Step 3. Atualizar a página e a galeria.** Em `roteiros/cruzeiros.html` e `roteiros/cruzeiros.css`, preservar a rota, o catálogo, os créditos e os identificadores `msc` e `costa`. Incluir descrição e título próprios e retorno direto à home. Em `roteiros/cruzeiros.js`, preservar a galeria com toque, teclado, legenda e retorno de foco. Tratar indisponibilidade de foto e catálogo parcial ou ausente com as âncoras públicas presentes no HTML. Limitar a adaptação em `script.js` ao comportamento compartilhado necessário para o cabeçalho e o contato da U2. [US1.2, US2.3, FR2, FR5, NFR1.1, NFR2.1, NFR3.1, NFR3.3, C4]
- [x] **Step 4. Integrar o contato da oferta e das companhias.** Na home, reaproveitar o fluxo de configuração do contato. Na página de cruzeiros, carregar catálogo, compositor e renderizador em ordem com `defer`. Derivar a mensagem editorial do contexto da oferta ou companhia e entregar o CTA resolvido antes de anexar ou reinserir cartões. Mostrar o contato geral com seu rótulo ou a indisponibilidade em texto quando aplicável. Preservar endereço e configuração centralizados. Aplicar identificadores de teste aos novos controles interativos da home e da página. [US2.3, US3.2, FR5, FR9, NFR3.2, NFR3.3, C1, C6]
- [x] **Step 5. Escrever e rodar os testes após as mudanças.** Criar `tests/u2-cruzeiros/home-cruzeiros.spec.mjs`, `pagina-cruzeiros.spec.mjs`, `contato-cruzeiros.spec.mjs` e `jornada-cruzeiros.spec.mjs` no mesmo diretório. Ajustar em `tests/u1-home-consultoria/home-menu.spec.mjs` apenas a expectativa de itens publicados, incorporando Cruzeiros na posição prevista e preservando as demais asserções. Executar a suíte da U2 com o comando das instruções e repetir a regressão da U1. [US1.1, US1.2, US2.3, US3.2, NFR1.1, NFR2.1, NFR3.1–NFR3.3, NFR4.1]
- [x] **Step 6. Registrar evidências e alterações.** Conferir a prévia de desktop e celular, a galeria, os créditos e o contato interceptado. Registrar o resultado dos testes, os recursos locais verificados, a rastreabilidade e o manifesto de arquivos alterados. Deixar a verificação móvel da home integrada para a U4. [US1.2, US3.2, NFR2.1, NFR3.2, NFR4.1]

## Sources

- [Desenho funcional](../functional-design/functional-spec.md), [desenho não funcional](../nfr-design/security-design.md), [infraestrutura](../infrastructure-design/infrastructure-specification.md) e [contratos](../../../inception/contract-design/contract-summary.md).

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
