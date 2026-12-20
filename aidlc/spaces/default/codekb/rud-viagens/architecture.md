## Architecture Analysis

### System Overview
Site de múltiplas páginas servido por arquivos. O navegador combina marcação e dados locais. O servidor Node do projeto atende testes.

### Architectural Style
HTML com conteúdo editorial por rota e enriquecimento via scripts clássicos. O catálogo monta os cartões em tempo de execução. Não foi encontrada persistência de negócio no repositório.

### Component Relationships
```mermaid
flowchart LR
    Catalogo --> Cartoes
    Cartoes --> Destino
    Destino --> Galeria
    Destino --> Contato
    Contato --> WhatsApp
```

O catálogo fornece cartões para a home e a lista. Cada cartão leva ao detalhe, onde se acessam fotos e contato pelo WhatsApp.

### Data Flow
script.js:82–167 lê RUD_CATALOG, organiza entradas em Map e insere cartões nos contêineres presentes. Na página individual, a informação vem do HTML. script.js:168–179 identifica a rota e adapta o cabeçalho. A galeria usa um diálogo e um índice local.

### Key Design Decisions
A mesma lógica de navegação atende várias páginas. Cruzeiros tem renderização por companhia e galeria separada. O compositor isola a criação de links de atendimento.

### Improvement Opportunities
Isolar visualmente o piloto. Conferir o link de retorno nas variantes porque o nome do arquivo determina se a página pertence ao catálogo.

## Interaction Diagrams
```mermaid
sequenceDiagram
    Viajante->>Pagina: Abre destino
    Pagina->>Compositor: Solicita contato
    Compositor-->>Pagina: Estado e link
    Viajante->>WhatsApp: Escolhe link ativo
```

Ao carregar a página, o script pede um contato ao compositor. O estado retornado determina se existe link acionável. A pessoa precisa escolher o link para sair do site. Sem contato válido, a página mantém uma indicação de indisponibilidade.
