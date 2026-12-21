# Atlas de Cruzeiros — opção 06 com navios primeiro

## Summary
Aplicar a opção 06 com os cinco navios antes dos dez destinos, tanto no conteúdo como nos atalhos. Preservar as oito alternativas em endereço separado sem divulgação na navegação pública. Publicar a versão validada em rudviagens.com pela master.

## Implementation Plan
A ordem segue o contrato da equipe. Implementamos cada unidade e, antes da revisão, executamos verificações manuais e automatizadas dos fluxos alterados. Não há API nova, migração ou armazenamento de visitantes.

- [x] Step 1 — FR1, FR6, NFR1. Conferir Git, alterações preexistentes e configuração do Chromium em playwright.config.mjs e tests/support/serve-static.mjs. Verificar a descoberta dos testes de Cruzeiros. Separar as mudanças não relacionadas da versão a publicar.
- [x] Step 2 — FR2, FR3, FR4. Adaptar os dados da prévia em roteiros/cruzeiros-frota.js e roteiros/cruzeiros.js. Manter os campos por navio fotos (i, t, g para índice, legenda e grupo), destaques (t, d para título e descrição) e fonte. Reutilizar cruiseCompanies, ships, routes, ship, ports, nights, note, id e name de catalog.js, as imagens e legendas de roteiros/cruzeiros-fotos.js. Agrupar por navio ou escala sem perder vínculos. Selecionar Santos e a temporada corrente no fuso local. Não promover saídas passadas ou de outro ano como disponíveis.
- [x] Step 3 — FR2 a FR4, NFR2 e NFR3. Escrever e executar tests/u2-cruzeiros/atlas-dados.spec.mjs, com regressão de Búzios e Virtuosa nos dois sentidos, virada anual, ausência de dados, volume duplicado e referências de fotos.
- [x] Step 4 — FR1 a FR6, NFR1 a NFR4. Adaptar roteiros/cruzeiros.html, roteiros/cruzeiros.css e roteiros/cruzeiros.js ao Atlas. Mostrar primeiro a escolha de navio, fotos por ambiente, destaques e itinerários. Em seguida mostrar a grade de destinos e os percursos. Ligar as duas seções nos dois sentidos. Preservar #msc, #costa, retornos, orientação inicial, WhatsApp geral e por companhia via contato-whatsapp.js. Incluir teclado, foco, toque, carga sob demanda, alternativas a falhas e marcação de saída realizada. Sem rastreamento.
- [x] Step 5 — FR1, FR6. Manter as oito versões em inception/refined-mockups/index.html no registro da intent, com noindex, sem link nem seletor de propostas no site oficial. Manter a 06 original como referência. Validar acesso por URL direta e deixar o endereço para o solicitante.
- [x] Step 6 — FR1 a FR6, NFR1 a NFR4. Atualizar testes de interface afetados em tests/u2-cruzeiros/ e acrescentar atlas-interface.spec.mjs com integração entre seções, âncoras, mensagens, fotos, teclado e telas responsivas. Rodar os testes e conferir visualmente a página e a prévia. Preservar as garantias da suíte existente.
- [x] Step 7 — FR6. Registrar arquivos, verificações e rastreabilidade em code-summary.md e traceability.json. Após validar a entrega, integrar em master, fazer commit e push, conferir o GitHub Pages e as duas URLs, registrar o resultado e encerrar a intent.

## Testing Contract

```json
{
  "version": 1,
  "methodology": "test-after",
  "source": "team",
  "ordering": "Implementamos cada unidade e, antes da revisão, executamos verificações manuais e automatizadas dos fluxos alterados.",
  "scope": "bugfix",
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
      "Include a targeted regression for the bug or vulnerability.",
      "Keep the existing test suite green."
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
  "input_sha256": "sha256:2decc24d50a67e0debf71ef39940e3c1d81a4f8c365085203f44f67e0829529f",
  "contract_sha256": "sha256:897e94f4fca5f8302b0a5c81f51feec8dfd1ddc163a6fcaeb19159086838870c"
}
```
