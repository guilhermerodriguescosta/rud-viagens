# Plano de implementação da U4 Aventuras e Catálogo

## Summary

- Builds: três destaques de aventura na home, catálogo filtrado com tratamento de indisponibilidade, navegação final e atendimento de aventura.
- Touches: `index.html`, `destinos.html`, `script.js`, `styles.css` conforme necessário, CTAs das páginas de roteiro de aventura e `tests/u4-aventuras-catalogo/`.
- Tests: cinco a oito casos por grupo funcional em Chromium, regressão das unidades anteriores e verificação da prévia em desktop e celular.

## Etapas

- [x] Step 1. Conferir `playwright.config.mjs`, a disponibilidade do Chromium, as rotas e o acervo, a linha de base dos testes existentes e a captura de rede da home a 360 × 800. US1.1, US1.2, US2.5.
- [x] Step 2. Atualizar em `script.js` o consumo de `RUD_CATALOG.destinations` em home e catálogo. Validar `name`, `category`, `short`, `href` e a chave do arquivo de roteiro, preservando a primeira entrada válida de cada chave. Montar nós de texto e restringir rotas e caminhos de mídia ao acervo. Preservar a ordem do catálogo, selecionar Chapada Diamantina, Lençóis Maranhenses e Jalapão nessa ordem para a home e manter a entrada ativa de São Sebastião. US2.5.
- [x] Step 3. Ajustar em `index.html` a navegação final, a seção `#experiencias` e o acesso ao catálogo. Em `destinos.html`, apresentar estado de indisponibilidade com atendimento geral ao faltar lista válida. Preservar ancoragem, retornos, foco, proporções, créditos e metadados. Manter a leitura do cartão em falha de imagem e usar carregamento sob demanda abaixo da primeira tela. US1.1, US1.2, US2.5.
- [x] Step 4. Compor CTAs da home e dos roteiros de aventura com C6, mantendo São Sebastião com assunto próprio. Exibir rótulo e link quando disponíveis e texto de estado quando o compositor faltar, lançar erro ou retornar indisponível. US2.5, US3.2.
- [x] Step 5. Escrever e executar os testes previstos nas instruções, usando a configuração Playwright existente. Rodar a regressão U1/U2/U3. Conferir a prévia desktop e móvel e comparar o carregamento de mídia na home com a linha de base. US1.1, US1.2, US2.5, US3.2.
- [x] Step 6. Registrar a cobertura, evidência de testes e os caminhos modificados no resumo, rastreabilidade e manifesto da unidade. US1.1, US1.2, US2.5, US3.2.

## Referências

- Desenho funcional, desempenho, segurança e infraestrutura da U4.
- Contratos C3, C4, C5 e C6.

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
