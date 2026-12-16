# Estrutura, rotas e imagens

## Navegação atual

A home (`index.html`) tem navegação para Início, Milhas aéreas, Cruzeiros, Passagens aéreas, Experiências, Aventuras e destinos e Contato. O link Milhas aéreas aponta para `#milhas`, dentro da seção `#inicio`. A marca volta para `#inicio`. O botão móvel alterna `aria-expanded`. Há também `#conteudo`, `#milhas`, `#milhas-title`, `#diferenciais` e `#year`. A home aponta para `destinos.html`, `roteiros/cruzeiros.html` e `roteiros/consultoria-milhas.html`.

`destinos.html` exibe os dez cartões de `catalog.js`, volta para `index.html#experiencias` e compartilha atalhos de WhatsApp e Instagram com a home. A home renderiza destaques com as chaves Chapada Diamantina, Lençóis Maranhenses e Jalapão, nessa ordem em `script.js`.

| Página | Capa do cartão em `assets/galerias/` |
| --- | --- |
| `roteiros/sao-sebastiao.html` | `sao-sebastiao/capa.jpg` |
| `roteiros/chapada-diamantina.html` | `chapada-diamantina/capa.jpg` |
| `roteiros/vale-do-pati.html` | `vale-do-pati/capa.jpg` |
| `roteiros/jalapao.html` | `jalapao/foto-1.jpg` |
| `roteiros/lencois-maranhenses.html` | `lencois-maranhenses/capa.jpg` |
| `roteiros/cruzeiros.html` | `costa-diadema/capa.png` |
| `roteiros/chapada-das-mesas.html` | `chapada-das-mesas/foto-1.jpg` |
| `roteiros/bonito.html` | `bonito/capa.jpg` |
| `roteiros/foz-do-iguacu.html` | `foz-do-iguacu/capa.jpg` |
| `roteiros/morro-de-sao-paulo.html` | `morro-de-sao-paulo/capa.jpg` |

Com JavaScript, os dez detalhes retornam a `../destinos.html`. A consultoria retorna a `../index.html#milhas`. As páginas de cruzeiro e consultoria precisam manter seus endereços e os destinos dos links de volta durante a revisão de navegação, salvo decisão explícita sobre sua substituição.

| Outras páginas em `roteiros/` | Comportamento e links |
| --- | --- |
| `consultoria-milhas.html` | Apresenta o serviço e tem CTAs de atendimento por WhatsApp |
| `seguro-viagem.html` | Consulta pelo WhatsApp e volta à home |
| `costa-diadema.html` | Chamada para `cruzeiros.html#costa` |
| `msc-musica.html` | Chamada para `cruzeiros.html#msc` |
| `creditos-fotos.html` | Links para fontes e licenças e volta à home |
| `cruzeiros-creditos.html` | Links para fontes e licenças e volta para `cruzeiros.html` |

O domínio configurado tem 17 documentos HTML no repositório. Links externos identificados no código do site são WhatsApp, Instagram, fontes e licenças de imagens. Nenhum link de entrada foi identificado no HTML de navegação, nos cartões ou no renderer de cruzeiros para as duas páginas de navios, as duas páginas de créditos ou a página de seguro.

## Acervo existente

- A home usa `assets/logo-rud-instagram.jpg`, a foto de equipe `assets/rudnei-gessica.jpeg` e a imagem de Chapada Diamantina (`assets/galerias/chapada-diamantina/foto-1.jpg`) na figura da seção de milhas, com legenda e link para créditos. O mesmo caminho também aparece em regra de fundo do estilo compartilhado.
- São Sebastião, Chapada Diamantina, Jalapão e Lençóis têm capas e galerias locais. As galerias dos roteiros usam `data-gallery`, fotos em JPG e carregamento preguiçoso.
- Cruzeiros dispõe de capa de cartão e acervo de cinco navios (MSC Virtuosa, MSC Divina, MSC Musica, MSC Seaview e Costa Diadema), além de dez galerias de destinos associadas a `assets/galerias/cruzeiros-turisticos/`. As capas dos navios vêm de `catalog.js`, e as demais fotos e metadados de `roteiros/cruzeiros-fotos.js`. Existe também uma coleção anterior em `assets/galerias/cruzeiros/`.
- Créditos e referências estão em `assets/galerias/CREDITOS.md`, nas páginas de créditos, nos arquivos `FONTES.md` das coleções e nos metadados de cruzeiros. A inspeção verifica referências no código e no acervo. A adequação visual de cada recorte depende de revisão visual.
