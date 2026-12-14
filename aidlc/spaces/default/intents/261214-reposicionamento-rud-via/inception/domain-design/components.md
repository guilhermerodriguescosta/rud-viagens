# Componentes do site da Rud Viagens

```yaml
components:
  - name: ApresentacaoComercial
    summary: Compõe a home e as páginas internas com a oferta adequada a cada percurso.
    behaviour: >
      Ordena milhas, cruzeiros, passagens, nova experiência e aventuras na home.
      Distingue interesse no curso ainda em preparação, atendimento das ofertas
      disponíveis e a nova experiência em São Sebastião sem ação comercial.
      Exibe as condições da consultoria junto ao preço e à chamada de atendimento.
    responsibilities:
      - Conteúdo e ordem da home, consultoria, página de cruzeiros e seções comerciais.
      - Controles de apresentação e metadados próprios de cada página alterada.
      - Identidade e disponibilidade comercial das ofertas apresentadas.
    depends_on:
      - component: Navegacao
        interaction: Aplica o mapa de páginas, retornos e âncoras.
        style: sync
      - component: Catalogo
        interaction: Obtém as entradas de aventura na ordem comercial e os dados de cruzeiros.
        style: sync
      - component: ContatoWhatsApp
        interaction: Resolve as chamadas de atendimento por oferta.
        style: sync
      - component: Midia
        interaction: Aplica fotos, textos alternativos e créditos aos destaques e galerias.
        style: sync
    dependents: []
    entities:
      - name: Oferta
        identifier: chaveOferta
        attributes: [titulo, descricao, disponibilidade, chamadaEditorial]
  - name: Navegacao
    summary: Preserva o mapa de endereços e aplica o comportamento do menu e dos retornos.
    behaviour: >
      Mantém a ordem do menu, diferencia os dois destinos da navegação de
      São Sebastião e preserva URLs e âncoras públicas mapeadas. O menu compacto
      expõe seu estado, fecha ao escolher um destino e permite saída por Escape.
    responsibilities:
      - Caminhos, âncoras, destinos de volta e navegação por teclado.
      - Coerência entre links do HTML e links gerados no navegador.
    depends_on: []
    dependents:
      - component: ApresentacaoComercial
        interaction: Aplica o mapa de páginas, retornos e âncoras.
    entities:
      - name: DestinoDeNavegacao
        identifier: endereco
        attributes: [rotulo, caminho, ancora, destinoDeVolta]
  - name: Catalogo
    summary: Mantém as entradas de roteiros e companhias e os dados de seus cartões.
    behaviour: >
      Preserva as rotas do catálogo existente e seleciona Chapada Diamantina,
      Lençóis Maranhenses e Jalapão para a home por identificação explícita.
      Mantém o roteiro sob medida de São Sebastião como entrada ativa com
      nome distinto da nova experiência anunciada na home.
    responsibilities:
      - Dados dos roteiros, cartões do catálogo e companhias de cruzeiro.
      - Vínculo de cada cartão ao endereço já publicado, com retorno verificável.
    depends_on: []
    dependents:
      - component: ApresentacaoComercial
        interaction: Obtém as entradas de aventura na ordem comercial e os dados de cruzeiros.
    entities:
      - name: EntradaDeCatalogo
        identifier: chaveEntrada
        attributes: [titulo, categoria, descricaoCurta, rota, referenciaDeCapa]
        references:
          - entity: DestinoDeNavegacao
            owned_by: Navegacao
            relationship: A rota identifica o destino público a ser conferido no mapa.
      - name: CompanhiaDeCruzeiro
        identifier: chaveCompanhia
        attributes: [nome, ancora, navios, apresentacao]
  - name: ContatoWhatsApp
    summary: Monta links de atendimento com o destinatário oficial e mensagem por assunto.
    behaviour: >
      Aplica a mensagem da oferta, codifica o texto no link e mantém o destino
      restrito ao contato oficial via HTTPS. A mensagem fica disponível para
      conferência pelo visitante. O envio é feito pelo visitante no WhatsApp.
    responsibilities:
      - Configuração do destinatário e geração ou ajuste de links por assunto.
      - Mensagem de interesse no treinamento e mensagens das ofertas em atendimento.
    depends_on: []
    dependents:
      - component: ApresentacaoComercial
        interaction: Resolve as chamadas de atendimento por oferta.
    external_dependencies:
      - name: WhatsApp
        kind: other
        purpose: Destino do link para iniciar a conversa com texto preenchido.
    entities:
      - name: ChamadaDeAtendimento
        identifier: assunto
        attributes: [rotulo, mensagem, canal]
  - name: Midia
    summary: Reaproveita o escudo, as fotografias e as galerias já mantidas no projeto.
    behaviour: >
      Mantém referência, proporção, texto alternativo e crédito de cada imagem
      aplicável. As fotos fora da primeira tela podem carregar sob demanda.
      A ausência de uma foto não impede a leitura da oferta.
    responsibilities:
      - Referências ao acervo, metadados de acessibilidade e créditos.
      - Regras de exibição das capas, escudo, fotos e galerias.
    depends_on: []
    dependents:
      - component: ApresentacaoComercial
        interaction: Aplica fotos, textos alternativos e créditos aos destaques e galerias.
    entities:
      - name: AtivoVisual
        identifier: caminho
        attributes: [textoAlternativo, credito, proporcao, colecao]
```

## Component Diagram

```mermaid
flowchart LR
  ApresentacaoComercial -->|segue o mapa| Navegacao
  ApresentacaoComercial -->|lê ofertas de viagem| Catalogo
  ApresentacaoComercial -->|monta o contato| ContatoWhatsApp
  ApresentacaoComercial -->|aplica o acervo| Midia
```

Alternativa textual. Apresentação Comercial consulta Navegação para os endereços, Catálogo para os dados de roteiros e cruzeiros, Contato WhatsApp para os links de atendimento e Mídia para o acervo. As referências de endereço em dados do catálogo são literais verificáveis, sem chamada do catálogo à navegação.

## Component Summary

| Componente | Finalidade | Depende de | Consumidores | Entidades próprias |
| --- | --- | --- | --- | --- |
| ApresentacaoComercial | Home, seções e páginas da oferta | Navegacao, Catalogo, ContatoWhatsApp, Midia | — | Oferta |
| Navegacao | Menu, âncoras, endereços e retornos | — | ApresentacaoComercial | DestinoDeNavegacao |
| Catalogo | Entradas e dados de cruzeiros | — | ApresentacaoComercial | EntradaDeCatalogo, CompanhiaDeCruzeiro |
| ContatoWhatsApp | Links e mensagens de atendimento | — | ApresentacaoComercial | ChamadaDeAtendimento |
| Midia | Escudo, fotos, galerias e créditos | — | ApresentacaoComercial | AtivoVisual |

## Entity Ownership

| Entidade | Componente proprietário | Identificador | Atributos | Referências |
| --- | --- | --- | --- | --- |
| Oferta | ApresentacaoComercial | chaveOferta | titulo, descricao, disponibilidade, chamadaEditorial | — |
| DestinoDeNavegacao | Navegacao | endereco | rotulo, caminho, ancora, destinoDeVolta | — |
| EntradaDeCatalogo | Catalogo | chaveEntrada | titulo, categoria, descricaoCurta, rota, referenciaDeCapa | DestinoDeNavegacao por rota |
| CompanhiaDeCruzeiro | Catalogo | chaveCompanhia | nome, ancora, navios, apresentacao | — |
| ChamadaDeAtendimento | ContatoWhatsApp | assunto | rotulo, mensagem, canal | — |
| AtivoVisual | Midia | caminho | textoAlternativo, credito, proporcao, colecao | — |

## External Dependencies

| Componente | Dependência | Tipo | Finalidade |
| --- | --- | --- | --- |
| ContatoWhatsApp | WhatsApp | other | Abrir conversa externa por ação explícita do visitante. |

## Rationale

| Componente | Motivo do limite |
| --- | --- |
| ApresentacaoComercial | O conteúdo das ofertas muda conforme calendário e decisões comerciais. |
| Navegacao | Endereços e âncoras são públicos e precisam manter compatibilidade durante as mudanças. |
| Catalogo | Home, catálogo e cruzeiros consomem dados já organizados em fonte compartilhada. |
| ContatoWhatsApp | Destinatário e composição da mensagem precisam ser validados em um ponto comum. |
| Midia | Imagens, acessibilidade e créditos exigem verificação transversal em todas as páginas alteradas. |

**Opção A.** Manter esses cinco limites dentro da estrutura existente. Home e páginas compõem os comportamentos compartilhados. A mudança é gradual, com menos duplicação e reversível por unidade. Exige verificar ordem de execução entre os scripts atuais.

**Opção B.** Implementar cada oferta com navegação, fotos e contato próprios. A revisão por oferta seria direta, mas as regras de URLs e mensagens se repetiriam e poderiam divergir. A consolidação posterior tocaria várias páginas.

**Recomendação:** opção A. O [registro de decisões](decisions.md) explica as alternativas e as verificações necessárias.

## Sources

- [Requisitos](../requirements-analysis/requirements.md), [histórias](../user-stories/stories.md) e [proposta visual aprovada](../refined-mockups/mockups.md)
- [Arquitetura existente](../../../../codekb/rud-viagens/architecture.md), [inventário de componentes](../../../../codekb/rud-viagens/component-inventory.md) e [dependências](../../../../codekb/rud-viagens/dependencies.md)
- [Práticas da equipe](../practices-discovery/team-practices.md) e [decisão sobre medição](domain-design-questions.md)
