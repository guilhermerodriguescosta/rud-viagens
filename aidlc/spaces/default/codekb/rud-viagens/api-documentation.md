# Interfaces observadas

## Catálogo
catalog.js expõe RUD_CATALOG. Cada item de destinations inclui name, category, short, href, image e alt. script.js:82 valida o formato da lista e a rota de cada item. Sem catálogo utilizável, retorna um mapa vazio e a página de lista exibe o estado vazio. cruiseCompanies fornece dados por companhia e navio.

## Contato
window.RUD_CONTATO.compor({ assunto, mensagem, rotulo }) devolve estado, href e rotulo. Um assunto reconhecido e textos válidos geram oferta. Dados incompletos usam geral. Número inválido leva a indisponivel com href nulo. URLSearchParams codifica text em https://wa.me/{numero}?text={mensagem}. A home também tem links para Instagram.

## Servidor local
tests/support/serve-static.mjs atende em 127.0.0.1 na porta 4173. A raiz resolve index.html. Arquivos públicos permitidos retornam 200, HEAD omite o corpo, caminhos inválidos ou ausentes retornam 404 e erros inesperados retornam 500. Não há API de reservas identificada.
