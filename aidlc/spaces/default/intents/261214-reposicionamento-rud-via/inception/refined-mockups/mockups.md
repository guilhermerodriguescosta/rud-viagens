# Proposta visual da Rud Viagens

[Abrir a prévia navegável da home](preview.html) · [Abrir a prévia da consultoria](preview-consultoria.html)

A home abre com milhas, uma foto do acervo e um link direto à consultoria. O treinamento aparece na mesma abertura com “Em breve” e link de interesse no WhatsApp. O destaque amplo de cruzeiros dá lugar, na sequência, à cotação de passagens, à nova experiência de São Sebastião e aos três destinos de aventura. Contato encerra a jornada.

## Mapa proposto de navegação

| Menu | Destino da versão final | Comportamento na home |
| --- | --- | --- |
| Início | `index.html#inicio` | Volta à abertura |
| Milhas aéreas | `index.html#milhas` | Abre o destaque com as duas ofertas. Consultoria vai a `roteiros/consultoria-milhas.html`. Interesse no curso vai ao WhatsApp. |
| Cruzeiros | `index.html#cruzeiros` | O visitante pode abrir `roteiros/cruzeiros.html` ou iniciar contato de cruzeiros. |
| Passagens aéreas | `index.html#passagens` | A cotação vai ao WhatsApp com a oferta indicada. |
| Experiências | `index.html#experiencia-litoral-norte` | Nova experiência, com “Em breve”, sem ação de compra ou pedido de proposta. |
| Aventuras e destinos | `index.html#experiencias` | Chapada Diamantina, Lençóis Maranhenses e Jalapão abrem os respectivos roteiros existentes. “Conhecer mais destinos” abre `destinos.html`. |
| Contato | `index.html#contato` | Abre a área de contato geral da Rud Viagens. |

Manter `#milhas` como retorno da consultoria e preservar `#experiencias`, `#servicos`, `#sobre`, `#duvidas`, `#diferenciais` e as demais âncoras públicas do inventário. Os blocos de serviços, apresentação da equipe, diferenciais e dúvidas permanecem disponíveis abaixo dos destaques comerciais, sem ocupar a primeira tela. Aplicar o mapa aos links estáticos e aos links gerados por script.

## Telas e variações

| Tela | Desktop | Celular | História |
| --- | --- | --- | --- |
| Home e milhas | Cabeçalho em linha, título e ofertas à esquerda, uma foto do acervo à direita. | Logo e menu compacto. Título e ofertas vêm antes da foto. | US1.1, US1.2, US2.2 |
| Consultoria | Abertura com o benefício até a primeira emissão e o investimento. A seguir, etapas, grupo e condições. | Blocos em uma coluna, com CTA visível no fluxo de leitura. | US2.1, US3.1 |
| Cruzeiros | Destaque em duas colunas e ligação à página atual. Na página, introdução e proposta de valor precedem as galerias por companhia. | Texto e ações acima da foto. Na página interna, cartões empilhados. | US2.3 |
| Passagens | Faixa curta em creme com texto e CTA próprio. | Texto seguido do botão de cotação. | US3.2 |
| Nova experiência em São Sebastião | Foto do acervo e descrição com “Em breve”. | Descrição e status juntos, seguidos pela foto. | US2.4 |
| Aventuras e catálogo | Três cartões com imagens e link ao catálogo. Catálogo mantém as rotas atuais e distingue o roteiro comercial de São Sebastião. | Cartões em coluna com título e link próprios. | US2.5 |
| Contato | Chamada geral no rodapé comercial. | Botão em largura confortável para toque. | US3.2 |

## Duas ofertas em São Sebastião

Na home, usar **“Experiência Litoral Norte — São Sebastião”** com **“Em breve”** e sem chamada comercial. No catálogo e na página `roteiros/sao-sebastiao.html`, propor o rótulo **“Roteiro sob medida — São Sebastião”** e manter o atendimento para proposta personalizada. O nome é editorial e pode ser revisto nesta aprovação. Preservar URL, galeria e links de retorno do roteiro atual. A prévia da home usa uma foto do mesmo acervo para representar o local.

## Escopo da prévia

A prévia é um arquivo de desenho separado do site publicado. Home e consultoria têm telas navegáveis. Links dos demais roteiros abrem as páginas existentes como referência de rota. Ações de WhatsApp na prévia mostram o tipo de mensagem previsto sem iniciar um contato real. As revisões visuais devem observar a largura de celular, tablet e desktop e o encadeamento home → consultoria → contato.

## Sources

- [Requisitos aprovados](../requirements-analysis/requirements.md)
- [Histórias aprovadas](../user-stories/stories.md)
- [Práticas da equipe](../practices-discovery/team-practices.md)
- [Mapa de rotas e acervo](../../../../codekb/rud-viagens/code-structure.md)
- [Decisões de desenho](refined-mockups-questions.md)
