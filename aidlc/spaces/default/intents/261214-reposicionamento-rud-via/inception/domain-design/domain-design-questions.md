# Decisões do design de domínio

O desenho parte dos [requisitos](../requirements-analysis/requirements.md), das [histórias](../user-stories/stories.md) e do [mapa de navegação aprovado](../refined-mockups/mockups.md). A proposta aproveita a estrutura estática e separa as responsabilidades da home, das ofertas, do catálogo, da navegação, do WhatsApp e do acervo. Os dados dos roteiros ficam no catálogo. As regras para montar os contatos por oferta ficam no código compartilhado de WhatsApp.

## Q1. [Produto] Preparação da medição de cliques

A integração com o Google Analytics ficou para uma intenção futura. Nesta entrega, o site deve gerar eventos locais de clique por oferta, sem coleta nem envio a uma ferramenta, ou toda a instrumentação também fica para depois?

A. Deixar toda a instrumentação para a intenção futura. Nesta entrega, validar o link, o destinatário e a mensagem de cada botão.
B. Implementar agora os eventos locais por oferta, sem instalar Google Analytics, armazenar dados ou enviar eventos a terceiros.
X. Other (please specify)

[Answer]: A
