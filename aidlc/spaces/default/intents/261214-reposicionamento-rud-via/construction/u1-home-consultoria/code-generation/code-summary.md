# Implementação — U1 Home e Consultoria

A abertura da home prioriza milhas e apresenta a consultoria e o Rota das Milhas. O menu inclui Início, Milhas aéreas e Contato. A consultoria usa a rota existente e explica diagnóstico, estratégia, encontro online ou presencial conforme combinado, acompanhamento, grupo e investimento de R$ 800. A FAQ diferencia o contato inicial pelo WhatsApp da modalidade do encontro.

## Arquivos alterados

| Área | Arquivos | Mudança |
| --- | --- | --- |
| Home e consultoria | `index.html`, `roteiros/consultoria-milhas.html`, `styles.css` | Conteúdo, títulos e descrições, escudo proporcional, navegação e apresentação responsiva. |
| Navegação e atendimento | `script.js`, `contato-whatsapp.js` | Menu por teclado e toque. Composição compartilhada com estados específico, geral e indisponível. A navegação interna continua acessível quando o script de contato falha. |
| Prévia e suíte | `package.json`, `package-lock.json`, `playwright.config.mjs`, `tests/support/serve-static.mjs`, `.gitignore` | Playwright e servidor de arquivos públicos em loopback. Dependências baixadas e resultados de testes são ignorados pelo Git. |
| Testes da U1 | `tests/u1-home-consultoria/{contact,home-menu,consultoria,journey}.spec.mjs` | 20 cenários de composição, interface e integração. |

## Evidências

- A execução final da suíte U1 em Chromium passou com **20 de 20 testes**. Os testes cobrem três perfis de tela, proporção do escudo, estado do menu, rotas, consultoria e interesse no curso.
- O teste integrado percorreu home → consultoria → WhatsApp e interceptou a navegação externa para verificar número e mensagem. A contingência bloqueou o script de contato e conferiu o aviso e o retorno à home.
- A checagem nominal de rede conferiu **76 respostas locais HTTP 200** nos cenários de home, consultoria e jornada integrada. A imagem principal carrega imediatamente e a foto abaixo da primeira tela na seção Sobre carrega sob demanda.
- As duas páginas foram inspecionadas visualmente no Chromium em celular e desktop, incluindo menu, botões, textos e proporções.
- O Chromium exigiu execução com permissão adicional nesta máquina devido ao bloqueio da sandbox do macOS. A suíte final foi executada nesse ambiente.
- A comparação móvel formal da home integrada permanece planejada para a U4, conforme decisão aprovada. Nenhum teste escrito da U1 ficou sem execução.

[Plano aprovado](code-generation-plan.md) · [Comando e cenários de teste](unit-test-instructions.md) · [Rastreabilidade](traceability.json) · [Arquivos da unidade](source-manifest.json)
