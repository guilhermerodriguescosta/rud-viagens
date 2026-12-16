# Arquitetura do site

## Architecture Analysis

### System Overview

Site estático em português brasileiro, servido como arquivos HTML, CSS, JavaScript e imagens. A raiz configurada por `CNAME` é `rudviagens.com`.

### Architectural Style

Aplicação de múltiplas páginas com aprimoramento no navegador. O HTML preserva as páginas e seções principais, e os scripts compõem os cartões, links de atendimento e galerias. Não foi encontrado servidor de aplicação ou banco de dados no repositório.

### Component Relationships

```mermaid
flowchart LR
  H["Home e catálogo"] --> C["Catálogo de dados"]
  R["Páginas de roteiro"] --> S["Script compartilhado"]
  H --> S
  X["Página de cruzeiros"] --> C
  X --> F["Catálogo de fotos de cruzeiros"]
  X --> S
  S --> W["WhatsApp"]
```

Alternativa textual. Home e catálogo consultam os dados locais. Roteiros e cruzeiros carregam o script compartilhado. Cruzeiros também usa seus próprios dados de fotos. O script constrói os links de atendimento.

### Data Flow

Em home e catálogo, `catalog.js` define `RUD_CATALOG` antes de `script.js`, que preenche as grades. A home carrega também `contato-whatsapp.js` antes do script compartilhado, que usa o compositor `RUD_CONTATO` nas chamadas por assunto. Em cruzeiros, os scripts de catálogo e fotos precedem `cruzeiros.js`, que insere as companhias antes de o script compartilhado configurar os CTAs.

### Key Design Decisions

O catálogo centraliza textos resumidos, rotas e imagens dos cartões. Páginas de detalhe mantêm conteúdo independente. A conversão usa a abertura de uma conversa externa com mensagem predefinida, sem persistência local de solicitação.

### Improvement Opportunities

Ao redesenhar o menu, levar em conta os cabeçalhos estáticos e a substituição de cabeçalho em `script.js`. A ordem de carregamento e as âncoras públicas devem ser verificadas quando as seções mudarem. A seção inicial da home tem conteúdo estático, uma figura e um link de consultoria. O script compartilhado resolve a chamada do treinamento e também pode alterar outras partes da página. Uma página de comparação pode usar comportamento próprio para as abas e separar as variantes dos efeitos globais do site.

## Interaction Diagrams

```mermaid
sequenceDiagram
    actor V as Visitante
    participant P as Página do destino
    participant S as Script compartilhado
    participant W as WhatsApp
    V->>P: Abre um roteiro
    S->>P: Preenche o link de planejamento
    V->>P: Aciona a chamada de contato
    P->>W: Abre a URL com mensagem codificada
```

Alternativa textual. O visitante abre o roteiro, o script prepara o link e o clique abre o WhatsApp com a mensagem daquela chamada.
