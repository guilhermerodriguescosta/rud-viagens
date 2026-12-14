# Mapa de histórias por unidade

| História | Unidades | Diretórios | Implementação e ponto de entrada |
| --- | --- | --- | --- |
| US1.1 | U1; U2; U3; U4 | u1-home-consultoria; u2-cruzeiros; u3-passagens-experiencia; u4-aventuras-catalogo | Home. U1 estabelece abertura e milhas. U2 entrega cruzeiros, U3 passagens e experiência, U4 os destaques de aventura e a verificação da ordem completa. |
| US1.2 | U1; U2; U3; U4 | u1-home-consultoria; u2-cruzeiros; u3-passagens-experiencia; u4-aventuras-catalogo | U1 fixa a ordem e insere Início, Milhas aéreas e Contato. U2 insere Cruzeiros. U3 insere Passagens aéreas e Experiências. U4 insere Aventuras e destinos e testa a ordem completa e o funcionamento de todos os links. Cada unidade verifica as páginas e os destinos que altera. |
| US2.1 | U1 | u1-home-consultoria | Destaque de milhas → página existente da consultoria, condições, preço e grupo. |
| US2.2 | U1 | u1-home-consultoria | Destaque de milhas → Rota das Milhas com aviso de pré-lançamento e link de interesse. |
| US2.3 | U2 | u2-cruzeiros | Destaque → página de cruzeiros, informação por companhia e botões específicos. |
| US2.4 | U3 | u3-passagens-experiencia | Seção “Em breve” na home e distinção em relação ao roteiro que permanece no catálogo. |
| US2.5 | U4 | u4-aventuras-catalogo | U4 implementa os destaques e o acesso ao catálogo, testa os destinos e a contingência de catálogo vazio com aviso e WhatsApp geral e registra a checagem final do carregamento móvel. Para o AC2.5.3, vale a decisão de desempenho registrada no plano das unidades. |
| US3.1 | U1 | u1-home-consultoria | Home → consultoria → CTA de WhatsApp com a mensagem da oferta. |
| US3.2 | U1; U2; U3; U4 | u1-home-consultoria; u2-cruzeiros; u3-passagens-experiencia; u4-aventuras-catalogo | U1 verifica canal e mensagens de milhas. U2 verifica cruzeiros. U3 implementa a cotação de passagem e a mensagem do roteiro sob medida. U4 verifica aventuras e compara o conjunto dos links. |

## Implementação dentro de cada unidade

- **U1.** Conferir as rotas, ativos e contatos existentes, definir a ordem do menu, montar a home inicial e a consultoria e executar o teste contínuo do percurso.
- **U2.** Ajustar destaque e conteúdo, inserir o item de menu, conectar botões dinâmicos pelo contrato de contato e aferir os destinos e as mensagens em prévia.
- **U3.** Implementar as duas seções e itens de menu, distinguir a oferta já existente no catálogo e no detalhe e testar endereços e mensagens.
- **U4.** Selecionar os destaques por chave, inserir o item de menu, validar catálogo e roteiros, rodar as verificações integradas e verificar o carregamento móvel da home.

## Sources

- [Histórias e critérios de aceite](../user-stories/stories.md)
- [Telas e navegação](../refined-mockups/mockups.md)
- [Unidades e dependências](unit-of-work.md)
