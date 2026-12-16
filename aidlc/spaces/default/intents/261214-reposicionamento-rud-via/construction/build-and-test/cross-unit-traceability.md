# Rastreabilidade entre unidades

`aidlc engine sensor-traceability --stage build-and-test` passou. Todos os 37 IDs retornados têm cobertura e a lista `uncovered` está vazia. A tabela preserva a associação calculada a requisitos, unidades e arquivos. As jornadas automatizadas associadas rodam em Chromium via Playwright.

| ID | Veredito | Critérios, unidades e arquivos |
|---|---|---|
| FR1 | Coberto | `AC1.1.2`, `AC1.1.1`, `AC1.1.3` |
| FR2 | Coberto | `AC1.2.1`, `AC1.2.2`, `AC1.2.3` |
| FR3 | Coberto | `AC2.1.1`, `AC2.1.2`, `AC3.1.1`, `AC3.1.2` |
| FR4 | Coberto | `AC2.2.1`, `AC2.2.2`, `AC2.2.3` |
| FR5 | Coberto | `AC2.3.1`, `AC2.3.2`, `AC2.3.3` |
| FR6 | Coberto | `AC3.2.1`, `AC3.2.2`, `AC3.2.3` |
| FR7 | Coberto | `AC2.4.1`, `AC2.4.2` |
| FR8 | Coberto | `AC2.5.1`, `AC2.5.2`, `AC2.5.3` |
| FR9 | Coberto | `AC2.2.1`, `AC2.2.2`, `AC2.2.3`, `AC2.3.1`, `AC2.3.2`, `AC2.3.3`, `AC3.1.1`, `AC3.1.2`, `AC3.2.1`, `AC3.2.2`, `AC3.2.3` |
| NFR1 | Coberto | `u1-home-consultoria: NFR1.1`, `u1-home-consultoria: NFR1.2`, `u2-cruzeiros: NFR1.1`, `u3-passagens-experiencia: NFR1.1`, `u3-passagens-experiencia: NFR1.2`, `u4-aventuras-catalogo: NFR1.1`, `u4-aventuras-catalogo: NFR1.2` |
| NFR2 | Coberto | `u1-home-consultoria: NFR2.1`, `u1-home-consultoria: NFR2.2`, `u2-cruzeiros: NFR2.1`, `u3-passagens-experiencia: NFR2.1`, `u3-passagens-experiencia: NFR2.2`, `u4-aventuras-catalogo: NFR2.1`, `u4-aventuras-catalogo: NFR2.2` |
| NFR3 | Coberto | `u1-home-consultoria: NFR3.1`, `u1-home-consultoria: NFR3.2`, `u1-home-consultoria: NFR3.3`, `u2-cruzeiros: NFR3.1`, `u2-cruzeiros: NFR3.2`, `u2-cruzeiros: NFR3.3`, `u3-passagens-experiencia: NFR3.1`, `u3-passagens-experiencia: NFR3.2`, `u3-passagens-experiencia: NFR3.3`, `u3-passagens-experiencia: NFR3.4`, `u3-passagens-experiencia: NFR3.5`, `u4-aventuras-catalogo: NFR3.1`, `u4-aventuras-catalogo: NFR3.2`, `u4-aventuras-catalogo: NFR3.3`, `u4-aventuras-catalogo: NFR3.4` |
| NFR4 | Coberto | `u1-home-consultoria: NFR4.1`, `u2-cruzeiros: NFR4.1`, `u3-passagens-experiencia: NFR4.1`, `u4-aventuras-catalogo: NFR4.1` |
| AC1.1.2 | Coberto | `u1-home-consultoria: tests/u1-home-consultoria/journey.spec.mjs`, `u4-aventuras-catalogo: tests/u1-home-consultoria/home-menu.spec.mjs` |
| AC2.1.1 | Coberto | `u1-home-consultoria: tests/u1-home-consultoria/consultoria.spec.mjs` |
| AC3.1.1 | Coberto | `u1-home-consultoria: tests/u1-home-consultoria/journey.spec.mjs` |
| AC1.1.1 | Coberto | `u3-passagens-experiencia: index.html`, `u4-aventuras-catalogo: tests/u4-aventuras-catalogo/home.spec.mjs` |
| AC1.1.3 | Coberto | `u1-home-consultoria: index.html`, `u2-cruzeiros: tests/u2-cruzeiros/home-cruzeiros.spec.mjs`, `u3-passagens-experiencia: tests/u3-passagens-experiencia/qualidade.spec.mjs`, `u4-aventuras-catalogo: tests/u4-aventuras-catalogo/qualidade.spec.mjs` |
| AC1.2.1 | Coberto | `u3-passagens-experiencia: tests/u3-passagens-experiencia/home.spec.mjs`, `u4-aventuras-catalogo: tests/u4-aventuras-catalogo/home.spec.mjs` |
| AC1.2.2 | Coberto | `u1-home-consultoria: tests/u1-home-consultoria/home-menu.spec.mjs`, `u2-cruzeiros: tests/u2-cruzeiros/home-cruzeiros.spec.mjs`, `u3-passagens-experiencia: tests/u3-passagens-experiencia/home.spec.mjs`, `u4-aventuras-catalogo: tests/u4-aventuras-catalogo/home.spec.mjs` |
| AC1.2.3 | Coberto | `u1-home-consultoria: index.html`, `u2-cruzeiros: tests/u2-cruzeiros/jornada-cruzeiros.spec.mjs`, `u3-passagens-experiencia: tests/u3-passagens-experiencia/catalogo-roteiro.spec.mjs`, `u4-aventuras-catalogo: tests/u4-aventuras-catalogo/qualidade.spec.mjs` |
| AC2.1.2 | Coberto | `u1-home-consultoria: tests/u1-home-consultoria/consultoria.spec.mjs` |
| AC2.2.1 | Coberto | `u1-home-consultoria: index.html` |
| AC2.2.2 | Coberto | `u1-home-consultoria: tests/u1-home-consultoria/home-menu.spec.mjs` |
| AC2.2.3 | Coberto | `u1-home-consultoria: index.html` |
| AC2.3.1 | Coberto | `u2-cruzeiros: tests/u2-cruzeiros/pagina-cruzeiros.spec.mjs` |
| AC2.3.2 | Coberto | `u2-cruzeiros: roteiros/cruzeiros.html` |
| AC2.3.3 | Coberto | `u2-cruzeiros: tests/u2-cruzeiros/contato-cruzeiros.spec.mjs` |
| AC2.4.1 | Coberto | `u3-passagens-experiencia: index.html` |
| AC2.4.2 | Coberto | `u3-passagens-experiencia: tests/u3-passagens-experiencia/catalogo-roteiro.spec.mjs` |
| AC2.5.1 | Coberto | `u4-aventuras-catalogo: tests/u4-aventuras-catalogo/catalogo.spec.mjs` |
| AC2.5.2 | Coberto | `u4-aventuras-catalogo: tests/u4-aventuras-catalogo/catalogo.spec.mjs` |
| AC2.5.3 | Coberto | `u4-aventuras-catalogo: tests/u4-aventuras-catalogo/rede.spec.mjs` |
| AC3.1.2 | Coberto | `u1-home-consultoria: roteiros/consultoria-milhas.html` |
| AC3.2.1 | Coberto | `u3-passagens-experiencia: index.html`, `u4-aventuras-catalogo: tests/u3-passagens-experiencia/contato.spec.mjs` |
| AC3.2.2 | Coberto | `u3-passagens-experiencia: tests/u3-passagens-experiencia/contato.spec.mjs`, `u4-aventuras-catalogo: tests/u4-aventuras-catalogo/atendimento.spec.mjs` |
| AC3.2.3 | Coberto | `u3-passagens-experiencia: tests/u3-passagens-experiencia/contato.spec.mjs`, `u4-aventuras-catalogo: tests/u4-aventuras-catalogo/atendimento.spec.mjs` |
