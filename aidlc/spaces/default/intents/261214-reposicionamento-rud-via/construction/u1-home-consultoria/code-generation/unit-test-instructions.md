# Instruções de teste — U1 Home e Consultoria

## Test framework setup and configuration

Usar Playwright com Chromium no navegador local. O runner, a configuração e o servidor de prévia em loopback serão preparados no primeiro passo. Instalar as dependências declaradas no manifesto, usando o lockfile em checkouts novos, e instalar o Chromium do Playwright antes de executar a suíte. O runner inicia o servidor local e encerra o processo depois dos testes. A configuração separa os resultados locais dos arquivos do site.

As verificações responsivas usam perfis representativos de celular, tablet e desktop. As checagens de largura e proporção avaliam as dimensões efetivas do conteúdo e do escudo. A tela de teste precisa estar carregada antes da comparação. O desenho usa os breakpoints e os ativos reais do site.

## Unit test command

Executar a partir da raiz do checkout da U1 após preparar o runner.

```sh
npx --no-install playwright test tests/u1-home-consultoria/
```

## Expected coverage targets

Vinte cenários executáveis: seis testes de composição de contato, seis de home e menu, seis da consultoria e dois de integração. A estratégia Standard exige testes de componentes e das interfaces principais. O escopo Classic mantém a suíte existente verde e não define um piso percentual adicional. A primeira suíte passa a existir nesta unidade. A checagem móvel formal da home integrada permanece prevista para a U4.

| Arquivo | Foco |
| --- | --- |
| `contact.spec.mjs` | Configuração do destinatário, mensagem, codificação e três estados do contato. |
| `home-menu.spec.mjs` | Ordem inicial, âncoras, teclado, menu, curso e apresentação responsiva. |
| `consultoria.spec.mjs` | Conteúdo, condições, CTA, retorno a Milhas, largura e escudo. |
| `journey.spec.mjs` | Percurso integrado e contingência baixando a página sem o script compartilhado de contato. |

## Mocking and test data

Usar páginas e ativos do checkout local. Interceptar a abertura do WhatsApp para conferir protocolo, número e mensagem decodificada. Para o componente isolado, usar mensagens editoriais de teste sem identificação de visitantes. O caso de falha bloqueia a requisição de `contato-whatsapp.js` antes da navegação, confere “Atendimento indisponível” e a ausência de link ativo, segue da home até a consultoria e volta a Milhas pelo link interno.

## Revisão manual

Na prévia local, abrir a home e a consultoria em desktop e celular, conferir o menu, o foco, as âncoras, o escudo, o aviso do curso e a modalidade de encontro. Registrar o navegador usado, os percursos conferidos e qualquer falha. A verificação automatizada não envia mensagens reais.
