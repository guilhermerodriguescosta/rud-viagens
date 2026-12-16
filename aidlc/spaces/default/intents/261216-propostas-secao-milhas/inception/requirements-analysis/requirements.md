# Requisitos das propostas para a seção de milhas

## Intent Analysis

Rud quer comparar novas composições para a seção de milhas depois de considerar inadequada a imagem da home. A comparação precede a escolha da seção definitiva. [Declaração da intent](../../ideation/intent-capture/intent-statement.md)

## Functional Requirements

- **FR1 — Cinco propostas.** A página apresenta exatamente cinco versões da seção de milhas, com composições visualmente distintas e sem a foto hoje usada na home. O texto e a chamada para ação podem variar. Verificar cada opção em desktop e celular.
- **FR2 — Página comparativa.** Servir as cinco propostas em `/proposta/proposta.html`. Abrir a primeira opção por padrão e trocar o painel ativo ao selecionar qualquer aba, mantendo visível qual opção está selecionada.
- **FR3 — Entrega.** Registrar no Git a página e o registro da intent. Verificar que ambos constam do histórico local. Publicar a página de comparação após a aprovação da prévia pela pessoa solicitante.

As condições de entrega e navegação estão no [resumo confirmado](requirements-analysis-questions.md).

## Non-Functional Requirements

- **NFR1 — Operação e acessibilidade.** As cinco opções são selecionáveis por mouse, toque e teclado. A aba ativa, seu foco e seu painel são identificáveis. Verificar a página em largura de celular e desktop, sem rolagem horizontal involuntária.
- **NFR2 — Integração.** A página é estática e isolada dos scripts da home. Verificar que a rota abre diretamente e que os arquivos da home continuam intactos antes da escolha do Rud.

## Constraints

- Seguir as convenções de HTML em pt-BR, CSS e JavaScript nativos do projeto. [Práticas da equipe](../../../../memory/team.md)
- Confirmar a publicação no domínio público depois da revisão da prévia. [Resumo confirmado](requirements-analysis-questions.md)

## Assumptions

Nenhuma para iniciar a implementação.

## Out of Scope

Aplicar à home a proposta que o Rud escolher.

## Open Questions

A preferência do Rud será conhecida após a comparação em produção.
