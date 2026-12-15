# Componentes de interface da U3

## Estrutura e contratos

| Local | Componente | Entradas e estado | Comportamento |
| --- | --- | --- | --- |
| `index.html` | Menu compartilhado | Rótulo, âncora, posição e estado aberto ou fechado do controle existente | Os dois novos destinos usam links nativos. No menu compacto, a seleção encerra a navegação pelo menu conforme o padrão compartilhado. |
| `index.html#passagens` | Seção de passagens → ação de contato | Título, texto editorial, assunto `passagens`, mensagem e rótulo | Renderiza texto estático e aplica à ação o resultado de C6. |
| `index.html#experiencia-litoral-norte` | Seção informativa → status e imagem | Título, atividades, estado editorial “Em breve” e imagem do acervo | Usa título semântico e status em texto. A foto informativa tem texto alternativo, dimensões proporcionais e carregamento sob demanda quando abaixo da primeira tela. Preservar os créditos pertinentes. |
| `destinos.html` | Lista existente → cartão do roteiro | Entrada de `RUD_CATALOG.destinations` em `catalog.js`, com `name`, `category`, `short`, `href` e imagem e texto alternativo existentes | Atualiza o cartão na origem, preservando a chave e a rota de C5. A experiência futura fica fora do catálogo. |
| `roteiros/sao-sebastiao.html` | Detalhe → proposta, galeria e retorno | Identificação do roteiro sob medida, conteúdo, assunto `roteiro_sao_sebastiao`, mensagem e rótulo de proposta | Mantém o endereço público, adapta a apresentação ao roteiro personalizado e resolve as ações de proposta pelo mesmo compositor. |

## Interação e integração

- O fluxo preserva o padrão visual do site, com escudo proporcional, paleta existente, ordem de leitura coerente em coluna no celular, informações de disponibilidade em texto e foco visível nos links.
- A home já pode consumir C6 pelo mecanismo compartilhado `data-whatsapp`. No detalhe, garantir que configuração e compositor sejam carregados antes de o script da página resolver os contatos. Os botões de proposta recebem assunto e mensagem próprios. Preservar a execução do catálogo e da navegação existentes.
- A ação usa como entradas somente valores editoriais. O compositor valida a configuração do destinatário e codifica o texto uma vez. A interface aplica o `href` somente quando válido e mostra o rótulo correspondente aos estados de oferta, contato geral ou indisponibilidade. Sem script, o conteúdo e as rotas internas estáticas continuam acessíveis.
- A seção futura permanece sem ação. “Em breve” é informação de leitura, sem controle desabilitado ou lugar na sequência de foco.
