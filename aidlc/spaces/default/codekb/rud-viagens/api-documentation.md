# Interfaces do site

## API interna
- contato-whatsapp.js publica window.RUD_CONTATO.compor({ assunto, mensagem, rotulo }). Devolve estado, href e rotulo. Para cruzeiros com mensagem e rótulo úteis, o estado é oferta. Dados incompletos acionam geral. Número inválido ou texto inviável produzem indisponivel e href nulo.
- catalog.js declara RUD_CATALOG.destinations e cruiseCompanies. Cada companhia fornece id, name, message, ships e routes. Os navios trazem name e image. Roteiros têm ship, nights, ports e observação note opcional. A montagem exige noites inteiras positivas e dois ou mais portos não vazios.
- roteiros/cruzeiros-fotos.js associa chaves ships e destinations a listas de caminhos por nome em RUD_CRUISE_PHOTOS. RUD_CRUISE_PHOTO_DETAILS oferece legendas por destino e posição.

## Integrações externas
O contato é uma navegação para https://wa.me/{numero}?text={mensagem} com codificação via URLSearchParams no compositor. Instagram é um link externo. Não foi identificado endpoint de fornecedor ou retorno de confirmação.

## HTTP de teste
tests/support/serve-static.mjs serve a raiz como index.html, arquivos permitidos e mídia. HEAD devolve só cabeçalhos. Caminhos ausentes ou fora da lista recebem 404. Erros inesperados recebem 500. O servidor existe para testes locais.

## Contratos do HTML da home
`data-contato-assunto` encaminha assunto, mensagem e rótulo a `window.RUD_CONTATO.compor`. O módulo devolve estado, endereço e rótulo, usados para apresentar link ou texto de indisponibilidade. `data-whatsapp` segue outro caminho em `script.js`, que monta o endereço direto. Na home, esse caminho verifica a presença do compositor. Serviços, rodapé e o atalho fixo usam essa segunda convenção.

A grade `data-featured-experiences` usa `RUD_CATALOG.destinations`. O código valida campos e caminhos, remove entradas duplicadas e cria cartões no DOM. O link HTML para `destinos.html` oferece acesso ao catálogo independentemente da grade.
