## Summary

- Builds: Proposta 1, Cinematográfica, nos nove destinos terrestres, com capa em tela cheia, experiências, planejamento, álbum e contato fixo no celular.
- Touches: Nove páginas HTML em roteiros/, estilos e comportamento locais dos destinos e testes em tests/refinamento-destinos/.
- Tests: 18 casos Playwright de lógica, integração e navegação, com verificações em celular e computador.

## Implementação

- [x] Step 1 — FR1, FR2, FR6, NFR5. Registrar como referência a escolha “1 . Aprovado” de 1.html em refined-mockups. Preservar as referências e as cinco prévias. Inventariar URLs, dados e fotos originais. Conferir Playwright e capturar a aparência e os fluxos da home, catálogo e Cruzeiros antes da edição.
- [x] Step 2 — FR3–FR5, NFR1–NFR4. Aplicar o piloto em lencois-maranhenses.html com destinos.css e, se necessário, destinos.js em roteiros/. Manter cabeçalho e retorno, destacar dunas, lagoas, Atins e Barreirinhas em três experiências, perfil e planejamento sob consulta. Reservar dimensões das imagens, priorizar a capa, adiar fotos fora da tela e manter as 12 descrições acessíveis em falhas. Reutilizar contato-whatsapp.js e script.js com mensagem personalizada, espaço para o botão móvel e foco visível.
- [x] Step 3 — FR7, NFR5. Adaptar o piloto a Bonito, Chapada das Mesas, Chapada Diamantina, Foz do Iguaçu, Jalapão, Morro de São Paulo, São Sebastião e Vale do Pati. Conferir sugestões, condições, imagens e mensagens próprias de cada destino sem prometer inclusões ou datas.
- [x] Step 4 — FR1–FR7, NFR1–NFR6. Escrever e executar os testes após implementar. Comparar capturas e fluxos com a base, revisar manualmente as duas larguras e corrigir regressões.
- [x] Step 5 — NFR6, FR6–FR7. Documentar resultados por URL e largura, falhas simuladas, arquivos e rastreabilidade em code-summary.md e traceability.json. Manter a entrega local.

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
