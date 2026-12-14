# Especificação de interação

## Menu principal

| Campo | Especificação |
| --- | --- |
| Categoria e entradas | Navegação com links nativos, rótulos e destinos do mapa, contexto da página e botão de abertura no modo compacto. |
| Estados | Em linha no desktop. Recolhido e expandido no compacto. Ao abrir, o foco permanece no botão e Tab alcança o primeiro link. Escape fecha e devolve o foco ao botão. A seleção fecha o menu e segue a âncora ou rota. |
| Responsividade | Uma coluna de links no menu compacto para celular e tablet, com área rolável se a altura for insuficiente. Menu em linha a partir de 1024 px quando todo o conteúdo couber. |
| Acessibilidade | Usar botão com nome “Menu”, `aria-expanded` e `aria-controls`. Ao fechar, remover links ocultos da ordem de Tab. Manter foco visível e alvos de 44 px como critério do desenho. |

## Ação de uma oferta

| Campo | Especificação |
| --- | --- |
| Categoria e entradas | Link com rótulo, rota interna ou URL oficial do WhatsApp e mensagem específica. |
| Estados | Padrão, foco, interação e retorno do WhatsApp. O link abre o aplicativo ou a versão web com texto preenchido, sem enviar a mensagem. A prévia mostra o texto localmente. |
| Mensagens | Consultoria: “Quero conhecer a consultoria de milhas.” Treinamento: “Quero saber mais sobre o Rota das Milhas.” Cruzeiros: “Quero encontrar meu próximo cruzeiro.” Passagens: “Quero solicitar uma cotação de passagem.” Aventuras: “Quero conhecer os roteiros disponíveis.” |
| Recuperação | Se o aplicativo não estiver disponível, permitir a abertura na versão web pelo mesmo link. Se o serviço externo estiver indisponível, o visitante pode voltar à página sem perder a navegação. |
| Aceite de ponta a ponta | Na mesma sessão, começar na home, acionar “Conhecer a consultoria”, confirmar a página existente de consultoria e acionar “Quero contratar minha consultoria”. No teste do site, confirmar o destinatário oficial e a mensagem dessa oferta antes de qualquer envio. |

## Cartão de oferta ou roteiro

| Campo | Especificação |
| --- | --- |
| Categoria e entradas | Conteúdo com título, descrição, imagem opcional, status e ação quando aplicável. |
| Estados | Disponível com link. “Em breve” com mensagem de interesse para Rota das Milhas. “Em breve” sem link comercial para a nova experiência. Quando faltar uma imagem ou ela falhar, o nome, a descrição e a ação aplicável permanecem disponíveis. |
| Responsividade | Grid de três roteiros em desktop e uma coluna no celular, com imagens dimensionadas para evitar mudanças de layout. No tablet, duas colunas quando os títulos couberem. |
| Acessibilidade | Status escrito junto ao título. Cada link tem um nome que identifica seu destino. Fotos informativas usam texto alternativo e preservam seus créditos. |

## Conteúdo estático e galerias

Texto principal, menu e links de oferta usam HTML navegável. Galerias existentes podem carregar fotos sob demanda, com dimensões reservadas. Uma foto indisponível não impede a leitura da oferta. Se o catálogo estiver vazio, indicar em texto que os roteiros estão indisponíveis e mostrar o contato geral. O formulário de diagnóstico segue pelo atendimento após a conversa.

## Sources

- [Requisitos](../requirements-analysis/requirements.md) e [histórias](../user-stories/stories.md)
- [Mapa do desenho](mockups.md)
