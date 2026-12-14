# Plano de divisão das entregas

A primeira unidade será o percurso aprovado da home até a página de consultoria e dali até o WhatsApp. Ela pode rodar no site estático existente com os componentes compartilhados necessários. Cada unidade terá revisão em prévia local, testes manuais e automatizados e integração em `master` após a revisão. A publicação continua sendo uma decisão separada.

As unidades agrupam mudanças que o visitante consegue verificar no site. Os contratos de links, rotas, catálogo e mídia são compartilhados. O desenho dos contratos vai definir como os botões de cruzeiro obtêm seus endereços completos e como a home escolhe, por chave e ordem explícita, os três roteiros em destaque.

## Q1. [Entrega] Tamanho das revisões depois da consultoria

Depois do percurso inicial de consultoria, como você prefere agrupar a revisão das outras ofertas?

A. Quatro unidades no total. Revisar separadamente cruzeiros, passagens e nova experiência, e aventuras e catálogo. Passagens e nova experiência ficam juntas na mesma unidade.
B. Três unidades no total. Revisar cruzeiros e passagens juntos. Revisar nova experiência, aventuras e catálogo juntos.
X. Other (please specify)

[Answer]: A

## Aprovação do plano

| Unidade | Tipo | Limite | Depende de |
| --- | --- | --- | --- |
| U1 — Home e consultoria | ui | Home inicial com destaque de milhas, menu com destinos utilizáveis na prévia, consultoria, interesse no Rota das Milhas, contato geral e regras compartilhadas para navegação, atendimento e mídia. O teste parte da home, abre a consultoria e chega ao WhatsApp na mesma navegação. | Site atual |
| U2 — Cruzeiros | ui | Destaque e página existente de cruzeiros, incluindo verificação de todos os links de WhatsApp inseridos pelos scripts. | U1, pelas regras compartilhadas de navegação e contato |
| U3 — Passagens e nova experiência | ui | Cotação de passagens, nova experiência de São Sebastião com “Em breve” e diferenciação do roteiro existente no catálogo e na página de detalhe. | U1, pelos destinos do menu e pelo contato por oferta |
| U4 — Aventuras e catálogo | ui | Seleção ordenada dos três destaques pela home, acesso ao catálogo e aos roteiros, verificações transversais de links, imagens e desempenho do conjunto alterado. | U1, U2 e U3 para os testes integrados dos fluxos e da home completa |

U2 e U3 têm a mesma dependência inicial. A revisão por unidade e a integração local seguem em sequência. Cada unidade é incorporada ao mesmo site estático. A ordem econômica será escolhida no planejamento de entrega.

[Answer]: Approve Plan
