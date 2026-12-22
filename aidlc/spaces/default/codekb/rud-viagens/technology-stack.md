# Tecnologias

## Produção
HTML em português brasileiro, CSS com consultas de mídia e JavaScript clássico executado pelo navegador. O código usa dialog, URLSearchParams, Set, atributos data-*, eventos de teclado e toque. Os arquivos de imagem incluem JPEG, WebP e SVG. Não há framework de interface ou compilador declarado.

## Desenvolvimento
O pacote privado rud-viagens usa npm e package-lock.json. A dependência @playwright/test e suas dependências playwright e playwright-core estão na versão 1.66.0. O servidor e a configuração usam módulos ES do Node.js. O projeto não fixa uma versão local do Node no manifesto.

## Hospedagem
CNAME registra rudviagens.com e .nojekyll acompanha o conteúdo estático. Esses arquivos não confirmam qual revisão está publicada.

## Recorte da página inicial
O navegador carrega a home e seus recursos estáticos por caminhos relativos, alguns com parâmetros de versão. O código analisado usa APIs DOM e JavaScript nativo. A execução da home dispensa uma etapa de empacotamento.
