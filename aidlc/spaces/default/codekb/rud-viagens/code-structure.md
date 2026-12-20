# Organização do código

| Área | Papel e arquivos |
|---|---|
| Entradas | index.html e destinos.html usam styles.css e scripts compartilhados. milhas.css complementa o estilo de milhas. |
| Dados e comportamento | catalog.js declara dados públicos. script.js controla navegação, cartões, galeria e contato com auxílio de contato-whatsapp.js. |
| roteiros/ | 14 documentos HTML. Nove destinos terrestres, dois serviços, uma página de cruzeiros e duas de navios. cruzeiros.css, cruzeiros.js e cruzeiros-fotos.js especializam a experiência marítima. |
| proposta/ | proposta.html, proposta.css e proposta.js formam uma prévia com abas. |
| assets/ | Identidade, ícones, galerias, créditos e conjuntos de imagens de navios. |
| Configuração | CNAME e .nojekyll na raiz. package.json e package-lock.json descrevem o ambiente npm. |
| Testes | playwright.config.mjs aponta para tests/. O servidor fica em support/ dentro dessa pasta. |

A convenção roteiros/<identificador>.html liga o endereço do cartão ao arquivo. O piloto carrega ../styles.css, ../contato-whatsapp.js e ../script.js com parâmetros de versão.
