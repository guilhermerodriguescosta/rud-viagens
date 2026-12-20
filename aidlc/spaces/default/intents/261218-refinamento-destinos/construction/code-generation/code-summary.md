# Destinos terrestres

A resposta “1 . Aprovado” selecionou a proposta Cinematográfica de Lençóis Maranhenses. As cinco prévias e as referências permanecem em inception/refined-mockups/.

## Arquivos e implementação

As nove primeiras linhas da tabela identificam os HTML atualizados em roteiros/. Os novos destinos.css e destinos.js, nessa pasta, aplicam o desenho e conectam capa e cartões ao álbum do script.js. Cada página mantém o acervo e a URL anterior. O contato usa contato-whatsapp.js e preserva a oferta sob medida de São Sebastião. Nenhum serviço externo recebe mensagens nos testes.

## Verificação

O arquivo novo tests/refinamento-destinos/destinos.spec.mjs passou nos 18 casos com Playwright 1.66.0 em 35,9 s. Foram 6 casos de contato, 6 de imagens e 6 de navegação e qualidade. A tabela mostra a mediana de três cargas locais sem cache em milissegundos. As cinco últimas linhas correspondem às prévias. Em uso normal, o monitor não registrou erros de página ou de recursos.

| Arquivo | LCP 360 px | LCP 1440 px |
|---|---:|---:|
| lencois-maranhenses.html | 44 | 56 |
| bonito.html | 56 | 52 |
| chapada-das-mesas.html | 32 | 52 |
| chapada-diamantina.html | 56 | 60 |
| foz-do-iguacu.html | 44 | 60 |
| jalapao.html | 52 | 72 |
| morro-de-sao-paulo.html | 24 | 44 |
| sao-sebastiao.html | 28 | 44 |
| vale-do-pati.html | 36 | 44 |
| 1.html | 52 | 52 |
| 2.html | 40 | 44 |
| 3.html | 48 | 56 |
| 4.html | 48 | 52 |
| 5.html | 44 | 44 |

A simulação de falha de uma foto ou de todas as fotos no piloto preservou descrições, navegação e contato. O telefone inválido retirou os links. A inspeção visual das capturas de Lençóis nas duas larguras revelou excesso de ações no cabeçalho móvel. O ajuste mantém o retorno ao catálogo e deixa o contato na barra inferior. Conferi também São Sebastião a 360 px.

## Limites e diferenças

A árvore local já continha alterações em relação ao Git. A comparação visual usou capturas locais anteriores às edições, com 28, 20 e 9 links respectivamente na home, catálogo e Cruzeiros. A foto do catálogo ainda carregava na captura inicial. Por isso a comparação automática do catálogo cobre os primeiros 360 px de altura, com cabeçalho e introdução. As outras duas páginas foram comparadas na altura de 860 px. Em clones sem essas capturas locais o teste verifica apenas a contagem dos links. Não houve auditoria manual integral de contraste em cada foto. Todos os casos novos rodaram. A suíte geral fica para a validação integrada em Build and Test.
