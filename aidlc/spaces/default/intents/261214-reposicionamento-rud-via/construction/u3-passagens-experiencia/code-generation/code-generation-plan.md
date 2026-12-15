# Plano de implementação — U3 Passagens e Experiência

## Summary

- Builds: seções e navegação de Passagens aéreas e Experiências na home, com identificação e atendimento do roteiro sob medida de São Sebastião.
- Touches: `index.html`, `destinos.html`, `catalog.js`, `roteiros/sao-sebastiao.html`, `script.js`, `styles.css`, `contato-whatsapp.js` e `tests/u3-passagens-experiencia/`.
- Tests: 24 testes Playwright em quatro arquivos, mais regressão das suítes existentes e verificação visual em prévia.

## Etapas

- [x] Step 1. Confirmar a configuração Chromium e servidor estático em `playwright.config.mjs`. Rodar a linha de base das suítes existentes antes de alterar a aplicação. Conferir o mapa de links e os consumidores de `script.js`, `catalog.js` e `contato-whatsapp.js`, incluindo home, catálogo, páginas de roteiro e cruzeiros. Registrar estado inicial. US1.1, US1.2, US3.2.
- [x] Step 2. Acrescentar em `index.html` Passagens aéreas e Experiências depois de Cruzeiros no menu, com âncoras `#passagens` e `#experiencia-litoral-norte`. Posicionar os dois blocos entre Cruzeiros e `#experiencias`, que mantém seu identificador e conteúdo. Mostrar as opções nacional e internacional, condições da cotação e o CTA de passagens. Mostrar surf, trilhas, cachoeiras e gastronomia com o estado “Em breve” sem chamada comercial. Reaproveitar estilos e mídia do acervo com texto alternativo, créditos pertinentes, dimensões disponíveis e carregamento sob demanda fora da primeira tela quando aplicável. Ajustar `styles.css` conforme necessário e usar identificadores de teste nas interações novas. US1.1, US1.2, US2.4, US3.2.
- [x] Step 3. Atualizar em `catalog.js` os campos `name` e `short` da entrada São Sebastião. Preservar `category`, `href`, `image` e `alt`, com a rota `roteiros/sao-sebastiao.html`. Conferir o título e a descrição próprios em `destinos.html`. No detalhe, alinhar título, H1, metadados e texto da proposta ao nome “Roteiro sob medida — São Sebastião”. Manter o acervo do detalhe, o retorno estático para `../destinos.html` e a descrição de como datas, duração e serviços dependem da proposta e disponibilidade. Em `script.js`, preservar o retorno do detalhe quando o cabeçalho dinâmico é montado e manter inalterados os demais roteiros. US1.2, US2.4.
- [x] Step 4. Ligar o CTA de Passagens e os CTAs de proposta do detalhe ao compositor C6 com `passagens` e `roteiro_sao_sebastiao`. Em `script.js`, aplicar aos novos CTAs o mesmo tratamento de âncora ou texto usado em Cruzeiros, mantendo o contato geral existente. Em `contato-whatsapp.js`, confirmar que os dois assuntos estão registrados e incluir entradas editoriais quando necessárias, com o destinatário oficial centralizado. Tratar oferta, geral, indisponível e ausência ou falha do compositor. O link só aciona navegação após interação explícita. US3.2, US2.4.
- [x] Step 5. Implementar os 24 testes de front-end descritos nas instruções, seis por grupo: home, catálogo e detalhe, atendimento e qualidade da interface. Reutilizar configuração Playwright e servidor existentes, sem modificar as dependências. Rodar a suíte U3 e a regressão U1/U2. Exercitar os percursos em prévia desktop e celular e registrar resultados. US1.1, US1.2, US2.4, US3.2.
- [x] Step 6. Registrar a cobertura de requisitos e o resultado dos testes em `traceability.json` e `code-summary.md`. Registrar em `source-manifest.json` os arquivos efetivamente modificados. Manter a entrega em prévia local para revisão. US1.1, US1.2, US2.4, US3.2.

## Referências

- Desenho funcional, desempenho e segurança da U3.
- Contratos C2, C3, C5 e C6.
- Mapa de histórias da U3 e revisão de infraestrutura.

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
