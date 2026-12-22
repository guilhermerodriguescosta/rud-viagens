## Architecture Analysis

### System Overview
O navegador carrega documentos estáticos, lê dados locais e monta os cartões no DOM. Não há camada própria de persistência ou serviço de negócios no servidor.

### Architectural Style
Site multipágina com scripts clássicos e aprimoramento progressivo. As âncoras e os retornos são HTML. Na falta de dados, as seções das companhias oferecem mensagens de indisponibilidade.

### Component Relationships
```mermaid
flowchart LR
  H[Home] --> C[Cruzeiros]
  D[Destinos] --> C
  K[Catalogo] --> C
  F[Fotos] --> C
  C --> A[Contato]
  A --> W[WhatsApp]
```
A home e o catálogo levam ao detalhe. O detalhe combina catálogo e fotos e pede ao compositor o endereço externo.

### Data Flow
A página localiza as companhias pelos IDs das seções. O código filtra cadastros incompletos, agrupa percursos, extrai os portos exceto Santos e associa galerias por nome. O diálogo armazena a seleção e o índice em memória.

### Key Design Decisions
O conteúdo é local. As atualizações dependem da edição dos arquivos. A ordem dos scripts com defer assegura os dados e o contato antes da montagem.

### Improvement Opportunities
Para cinco alternativas na mesma página, separar o estado de cada painel e evitar repetir IDs de seção. Manter a relação navio e roteiro antes de agrupar opções.

## Interaction Diagrams
```mermaid
sequenceDiagram
  participant V as Visitante
  participant P as Pagina
  participant C as Contato
  participant W as WhatsApp
  P->>C: Solicitar link da companhia
  C-->>P: Estado, endereco e rotulo
  V->>P: Escolher navio e consultar galeria
  P-->>V: Exibir fotos locais
  V->>P: Acionar contato disponivel
  P->>W: Abrir conversa com texto
```
O link é preparado antes do clique. A galeria é opcional. Com contato disponível, a ação abre a conversa, e o visitante decide se envia a mensagem.

## Interações da home
```mermaid
flowchart LR
  V[Visitante] --> H[Home]
  H --> D[Detalhes e catálogo]
  K[Dados do catálogo] --> J[Script compartilhado]
  J --> H
  H --> A[Compositor ou link direto]
  A --> W[WhatsApp]
```
Em texto: a home mantém links HTML para ofertas e catálogo. O script complementa a página com cartões gerados a partir dos dados locais e prepara links de atendimento por dois caminhos. A abertura do WhatsApp depende da ação do visitante.
