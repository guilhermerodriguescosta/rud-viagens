# Contratos de integração da Rud Viagens

O site usa HTML e JavaScript com dados locais. O navegador é o consumidor externo das páginas e abre o WhatsApp por ação do visitante. Os contratos abaixo cobrem as cinco dependências entre as unidades e a abertura do atendimento externo.

## Contratos

| # | Unidade fornecedora | Consumidor | Mecanismo | Proprietário |
| --- | --- | --- | --- | --- |
| C1 | U1 — Home e consultoria | U2 — Cruzeiros | HTML navegável e composição local de atendimento | U1 |
| C2 | U1 — Home e consultoria | U3 — Passagens e São Sebastião | HTML navegável e composição local de atendimento | U1 |
| C3 | U1 — Home e consultoria | U4 — Aventuras e catálogo | HTML, composição de atendimento e referências ao acervo | U1 |
| C4 | U2 — Cruzeiros | U4 — Aventuras e catálogo | Destinos públicos e controles HTML verificáveis | U2 |
| C5 | U3 — Passagens e São Sebastião | U4 — Aventuras e catálogo | Destinos públicos e entrada de catálogo compartilhada | U3 |
| C6 | U1 — Home e consultoria | Externo: navegador e WhatsApp | Abertura de URL HTTPS por clique | U1, pelo endereço gerado |

### C1 — Navegação e atendimento para cruzeiros

```yaml
contrato: C1
menu:
  item: Cruzeiros
  destino: index.html#cruzeiros
  ordem: 3
  publica: U2
  ordemCompartilhada: C3
origemDosDados: RUD_CATALOG.cruiseCompanies
atendimento:
  assunto: cruzeiros
  compositor: C6
  saida: ancora HTML com rotulo e href completos
```

Depois de carregar os dados de companhias, U2 chama `window.RUD_CONTATO.compor` conforme C6 e monta cada cartão com o rótulo e, quando disponível, o link retornados antes de inseri-lo no documento. A composição antes da inserção também vale para cartões renderizados novamente. Se a mensagem específica faltar, a função retorna o contato geral com rótulo próprio. Se o contato estiver indisponível ou o script compartilhado falhar ao carregar, U2 exibe “Atendimento indisponível” em texto e mantém o restante do cartão. Se os dados de companhias faltarem, a página mantém sua apresentação, seus retornos e o caminho de atendimento disponível. Uma segunda passagem pelos cartões já exibidos preservaria o fluxo antigo, mas poderia deixar âncoras incompletas entre a renderização e a configuração dos links.

### C2 — Navegação e atendimento para passagens e Experiências

```yaml
contrato: C2
menu:
  - {item: Passagens aéreas, destino: 'index.html#passagens', ordem: 4}
  - {item: Experiências, destino: 'index.html#experiencia-litoral-norte', ordem: 5}
publica: U3
passagens: {assunto: passagens, compositor: C6}
experiencia:
  disponibilidade: em_breve
  acaoComercial: false
```

U3 publica os itens somente quando as seções correspondentes estiverem navegáveis. Usa o contato de passagens no destaque homônimo. O anúncio da nova experiência mostra “Em breve” e fica sem chamada comercial. C5 preserva o atendimento da oferta separada que já consta no catálogo.

### C3 — Menu compartilhado, destinos e mídia

```yaml
contrato: C3
menu:
  - {ordem: 1, unidade: U1, item: Início, destino: 'index.html#inicio'}
  - {ordem: 2, unidade: U1, item: Milhas aéreas, destino: 'index.html#milhas'}
  - {ordem: 3, unidade: U2, item: Cruzeiros, destino: 'index.html#cruzeiros'}
  - {ordem: 4, unidade: U3, item: Passagens aéreas, destino: 'index.html#passagens'}
  - {ordem: 5, unidade: U3, item: Experiências, destino: 'index.html#experiencia-litoral-norte'}
  - {ordem: 6, unidade: U4, item: Aventuras e destinos, destino: 'index.html#experiencias'}
  - {ordem: 7, unidade: U1, item: Contato, destino: 'index.html#contato'}
ordemNaHome: [Milhas aéreas, Cruzeiros, Passagens aéreas, Experiências, Aventuras e destinos]
catalogo: destinos.html
contatoGeral: C6
midia:
  obrigatorios: [caminho, textoAlternativo]
  quandoAplicavel: [credito, largura, altura]
```

Os destinos da tabela são relativos à raiz do site. As páginas em `roteiros/` ajustam a referência com `../` quando saem desse diretório. A ordem é fixa, e cada entrega parcial mantém apenas os itens cujas páginas e âncoras estão utilizáveis. U4 valida ordem, links e funcionamento por toque e teclado com todas as entregas integradas. O menu compacto expõe seu estado, permite fechar com Escape e fecha ao seguir um destino. Preservar endereços públicos, títulos e descrições próprios das páginas alteradas e as âncoras legadas do mapa aprovado. Se uma imagem do acervo falhar, nome, descrição e link continuam legíveis. U4 registra a checagem móvel final da home e dos recursos, incluindo imagens redundantes na primeira tela e carregamento sob demanda quando aplicável.

### C4 — Compatibilidade dos fluxos de cruzeiro

```yaml
contrato: C4
secaoHome: 'index.html#cruzeiros'
pagina: roteiros/cruzeiros.html
ancorasDeCompanhia:
  fonte: RUD_CATALOG.cruiseCompanies
  politica: preservar os identificadores ja publicados
contato: {assunto: cruzeiros, compositor: C6}
```

U2 mantém a abertura do destaque, os retornos e a ligação para a página de cruzeiros, incluindo as âncoras das companhias e os links dinâmicos de C1. U4 verifica esse fluxo na home completa. Um link quebrado, uma âncora ausente ou um botão específico com texto genérico é falha do teste integrado.

### C5 — Oferta de São Sebastião e dados de aventura

```yaml
contrato: C5
experienciaFutura: {destino: 'index.html#experiencia-litoral-norte', disponibilidade: em_breve}
passagens: {destino: 'index.html#passagens', assunto: passagens}
roteiroAtual:
  chave: sao-sebastiao
  href: roteiros/sao-sebastiao.html
  nome: Roteiro sob medida — São Sebastião
  assunto: roteiro_sao_sebastiao
entradaLocal:
  origem: RUD_CATALOG.destinations
  obrigatorios: [name, category, short, href]
  opcionais: [image, alt]
  identidade: nome do arquivo do roteiro sem a extensao html
  disponivel: entrada presente na fonte publicada e com campos obrigatorios validos
  retirarDaOferta: remover a entrada correspondente da fonte publicada
destaques:
  consumidor: home
  chavesEmOrdem: [chapada-diamantina, lencois-maranhenses, jalapao]
  catalogoCompleto: destinos.html
```

U3 fornece a identificação e a rota da oferta ativa de São Sebastião. U4 mantém essa entrada e seus links quando altera a renderização do catálogo. Home e catálogo consomem a mesma lista de entradas válidas. Uma entrada válida está presente em `RUD_CATALOG.destinations`, tem os quatro campos obrigatórios preenchidos e referencia uma rota interna de roteiro com chave única. Na prévia, os testes também confirmam que as páginas referenciadas existem. Para retirar um roteiro da oferta, remover sua entrada da fonte publicada. Essa remoção é o que o faz desaparecer nos dois lugares, sem exigir um campo de suspensão. Se a página de detalhe também for retirada, remover ou ajustar as referências internas a ela antes de publicar.

A home seleciona da lista compartilhada os três destaques na ordem definida. Se uma chave não estiver na lista, mostra os roteiros restantes e mantém “Conhecer mais destinos”. Uma ausência inesperada na prévia precisa ser investigada. Se a lista estiver vazia, a página do catálogo exibe um aviso de indisponibilidade e usa o contato geral de C6. U4 testa uma lista completa, a retirada de um destaque da fonte publicada e a lista vazia, verificando a mesma regra na home e no catálogo.

### C6 — Abertura de atendimento no WhatsApp

```yaml
contrato: C6
interface: window.RUD_CONTATO.compor
execucao: sincrona
entrada:
  assunto: [geral, consultoria, treinamento, cruzeiros, passagens, aventuras, roteiro_sao_sebastiao]
  mensagem: texto editorial correspondente ao assunto, quando disponivel
  rotulo: texto do botao quando o contato especifico estiver disponivel
configuracao: numero oficial mantido na configuracao compartilhada do site
saida:
  estados:
    oferta: {href: URL HTTPS oficial com mensagem especifica, rotulo: rotulo de entrada}
    geral: {href: URL HTTPS oficial com mensagem geral, rotulo: Falar com a Rud Viagens}
    indisponivel: {href: null, rotulo: Atendimento indisponível}
  endereco: 'https://wa.me/<numero>?text=<mensagem-codificada>'
  acionamento: clique explicito do visitante
```

U1 fornece a função em um script compartilhado que pode carregar independentemente do código de renderização das páginas. Em cruzeiros, o HTML carrega os dados e esse script antes de `roteiros/cruzeiros.js`, com scripts clássicos em ordem de documento e `defer`, sem `async`. A chamada `compor({ assunto, mensagem, rotulo })` retorna sempre `{ estado, href, rotulo }`. A função usa apenas o número oficial da configuração compartilhada, em dígitos, e codifica a mensagem uma vez. Se o assunto for geral ou faltar texto específico utilizável, retorna o estado `geral` quando houver contato geral válido. Sem destinatário oficial válido ou texto geral quando ele for necessário, retorna `indisponivel`. O consumidor cria a âncora somente quando há `href`.

O endereço não carrega respostas do diagnóstico ou dados coletados do visitante. A abertura externa fica a cargo do navegador e o envio fica a cargo do visitante. Se a abertura falhar, o site não recebe confirmação e não dispara nova tentativa. Os testes cobrem os três retornos, a falha de carregamento do script compartilhado em cruzeiros e o resultado visível antes da inserção do cartão. Na confirmação do fluxo de atendimento, interceptam a navegação externa e verificam destinatário, mensagem decodificada e rótulo.

## Propriedade e evolução

- U1 mantém o mapa compartilhado do menu, as regras de composição dos links e a configuração oficial de WhatsApp. U2 e U3 mantêm as rotas e os dados de suas ofertas. U4 mantém a seleção dos destaques, os estados do catálogo e a verificação integrada.
- A versão de cada contrato acompanha a versão do site. Campos opcionais podem ser acrescentados quando os consumidores toleram campos desconhecidos. Remover ou mudar o sentido de um campo, rota, âncora ou assunto exige acordo com as unidades consumidoras e verificação de compatibilidade da navegação antes da integração.
- Os cinco contratos internos usam dados e documentos locais. Falhas de leitura ou composição são tratadas na renderização, com os estados descritos em cada contrato. A entrega não fornece uma API pública de negócios.

## Pontos em aberto

| Contrato | Questão | Unidade bloqueada |
| --- | --- | --- |
| — | Nenhum ponto de contrato em aberto. | — |

## Sources

- [Plano das unidades e decisão sobre desempenho](../units-generation/unit-of-work.md) e [dependências entre as unidades](../units-generation/unit-of-work-dependency.md).
- [Componentes do domínio](../domain-design/components.md) e [requisitos](../requirements-analysis/requirements.md).
- [Mapa de navegação](../refined-mockups/mockups.md), [interações](../refined-mockups/interaction-spec.md) e [decisões desta etapa](contract-design-questions.md).
