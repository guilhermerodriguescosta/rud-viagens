# Inventário de componentes

## Home e catálogo
index.html e destinos.html usam styles.css, catalog.js e script.js. A home também usa milhas.css. A seleção de destaques em script.js inclui Chapada Diamantina, Lençóis Maranhenses e Jalapão.

## Serviços e destinos
Consultoria, seguro, nove destinos e os detalhes individuais de dois navios são páginas em roteiros/. destinos.js encaminha o clique da foto destacada à imagem correspondente da galeria comum pelo endereço.

## Cruzeiros
roteiros/cruzeiros.html fornece a raiz e as seções #msc e #costa. cruzeiros.css organiza a apresentação. cruzeiros.js valida navios, agrupa roteiros e cria cartões de portos e ações por companhia a partir de catalog.js.

## Galerias e imagens
assets/ concentra fotos e ícones. cruzeiros-fotos.js indexa as imagens locais dos cinco navios e dos destinos. O diálogo de Cruzeiros admite setas, botões e gestos horizontais acima de 45 pixels. Ao fechar, o foco retorna ao cartão. A galeria geral fica em script.js.

## Atendimento
contato-whatsapp.js centraliza o compositor. script.js processa os atributos de contato e cruzeiros.js monta as ações por companhia. O contato geral continua disponível independentemente da seleção do navio quando o compositor funciona.

## Prévia de Milhas
proposta/proposta.js controla abas e painéis de proposta.html com proposta.css. Mantém aria-selected, tabIndex e hidden sincronizados e compensa a posição de leitura ao trocar painéis.

## Testes
playwright.config.mjs conecta os testes de interface e de contato ao servidor de tests/support. O servidor usa módulos nativos do Node.

## Página inicial
`index.html` apresenta Milhas, Cruzeiros, Passagens, a experiência anunciada de São Sebastião e Aventuras. Diferenciais, Sobre, Serviços e Dúvidas frequentes concentram o conteúdo editorial. Contato e rodapé fornecem pontos de atendimento geral.

## Estilos compartilhados
`styles.css` reúne layout, estilos responsivos, estados de menu e regras usadas por páginas internas. O destaque de Milhas também usa `milhas.css`.

## Comportamento compartilhado da home
`script.js` inicializa menu e foco por âncora, gera cartões de aventura e prepara as ações de contato. Também injeta atalhos fixos para WhatsApp e Instagram. Partes da lógica atendem ao catálogo e às páginas de roteiro.
