# Interfaces e integrações

| Superfície | Contrato observado |
| --- | --- |
| HTML estático | Leitura direta de caminhos `*.html`; navegação por links relativos e fragmentos |
| Catálogo local | `RUD_CATALOG.destinations[]` fornece nome, categoria, resumo, endereço, imagem e alternativa. `cruiseCompanies[]` fornece identificador, nome, mensagem, navios e rotas com portos e noites |
| Fotos de cruzeiros | `RUD_CRUISE_PHOTOS` fornece listas por grupo e nome. `RUD_CRUISE_PHOTO_DETAILS` acrescenta detalhes e proveniência de fotos de destinos |
| WhatsApp | `script.js` transforma `[data-whatsapp]` em link `https://wa.me/<telefone>?text=<mensagem codificada>`, usando a mensagem opcional de `data-message` |
| CTA por assunto | `script.js` lê `data-contato-assunto`, `data-contato-mensagem` e `data-contato-rotulo`, chama `RUD_CONTATO.compor({ assunto, mensagem, rotulo })` e usa o rótulo e a URL da resposta ou o estado de indisponibilidade. |
| Instagram | Link de navegação para `https://www.instagram.com/rud.viagens/` |
| Atribuição | Links públicos para as fontes do acervo e para licenças Creative Commons |

Nenhum endpoint de aplicação, operação de gravação, webhook ou contrato de pagamento foi identificado. A inspeção é estática e não valida os serviços externos.
