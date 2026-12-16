# Inventário de componentes

## Home e catálogo

`index.html` e `destinos.html` expõem os pontos de navegação e as grades de cartões conectadas a `catalog.js` e `script.js`.

## Seção de milhas da home

A seção `#inicio`, que contém a âncora `#milhas`, organiza a apresentação, as duas ofertas e a figura. A consultoria tem link próprio. O CTA do treinamento depende da resolução pelo script compartilhado. O CSS usa duas colunas para a seção em tela ampla, com layout de uma coluna em tela estreita.

## Páginas de roteiro

Os documentos em `roteiros/` apresentam destinos, consultoria e seguro, além de páginas de navios e de créditos. A maioria dos detalhes com atendimento usa o script compartilhado. O mapa individual está em [code-structure.md](code-structure.md).

## Catálogo de dados

`catalog.js` reúne entradas do catálogo e companhias de cruzeiros. É carregado como script clássico e lido pelos renderizadores.

## Script compartilhado

`script.js` preenche cartões e links de WhatsApp, muda os cabeçalhos de detalhes, alterna o menu responsivo, insere atalhos de contato na raiz e opera o visualizador comum de fotos.

## Cruzeiros

`roteiros/cruzeiros.html`, `cruzeiros.css`, `cruzeiros.js` e `cruzeiros-fotos.js` implementam as seções MSC e Costa, o carrossel e os dados fotográficos necessários.

## Ferramentas de teste

`package.json` declara `@playwright/test` em desenvolvimento.

## Estilos e acervo

`styles.css` concentra os estilos compartilhados. `assets/` contém imagens da agência, capas, galerias, ícones e documentação do acervo. O carregamento das imagens acontece por URLs relativas.
