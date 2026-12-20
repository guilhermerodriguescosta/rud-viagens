---
name: viajante
user-invocable: true
description: Avaliar a Rud Viagens como cliente simulado. Use em consultas ao Agente Viajante e nas revisões de requisitos, design e entrega com QA do projeto.
---

# Consulta ao Agente Viajante

O condutor coordena a consulta. Informe missão do cliente, momento de decisão se conhecido,
etapa, materiais ou prévia e versão. Evite revelar o caminho esperado antes da primeira impressão.

## Sob demanda

Aceite uma pergunta ou cenário em linguagem natural em qualquer etapa, inclusive sem fluxo ativo.
Use o papel Codex `aidlc-viajante-agent` quando a delegação estiver disponível e autorizada.
Caso contrário, leia `.codex/agents/aidlc-viajante-agent.md` e aplique a simulação em linha.
Na ausência de um espaço selecionado, use o espaço `default` para consultar o conhecimento.
Exemplo — `$viajante Tenho sete dias de férias e quero conhecer os Lençóis Maranhenses. Eu pediria uma proposta?`
Devolva o parecer ao solicitante sem mudar o estado do AI-DLC. Se faltar um dado indispensável,
faça uma pergunta por vez.

## Revisão automática pelo condutor

Em fluxo e em execução isolada, siga a lista efetiva `directive.support_agents`.
Somente se ela incluir `aidlc-viajante-agent`, use o parecer na etapa. Os momentos abaixo
usam `mode: inline`. Leia os arquivos de `inline_context_paths` na ordem indicada,
aplique a perspectiva ao rascunho do líder e sintetize o resultado antes da revisão formal
ou conclusão. Não abra subprocesso, não delegue, não crie arquivos de contribuição e não
substitua os demais colaboradores ou revisores. Se a colaboração estiver desligada,
preserve o trabalho individual do líder e informe a ausência da avaliação.

| Momento | Etapa | Material |
| --- | --- | --- |
| Refinamento de requisitos | `requirements-analysis` | Requisitos em discussão e necessidades do viajante |
| Validação do design | `refined-mockups` ou `rough-mockups` se for a única revisão visual prevista | Telas, textos e fluxo proposto |
| Validação da entrega | `build-and-test` | Mesma entrega que o `aidlc-quality-agent` está testando |

Não crie etapas extras. Reutilize o parecer do mesmo momento e versão. Reavalie os pontos
afetados se o material mudar. Na entrega, compartilhe os achados com o QA e apresente separadamente
os resultados técnicos e a percepção do cliente. Nunca substitua testes pelo parecer.

Apresente o parecer à pessoa. Preserve as decisões nos registros normais da etapa, conforme
o protocolo. Não edite o diário do motor nem o arquivo reservado ao revisor. Vincule cada
achado ao material avaliado. Se a cobertura estiver incompleta, explicite a lacuna.
Com ressalvas pendentes, apresente uma por vez e pergunte se a pessoa quer ajustar, aceitar o risco
ou indicar outra solução. Aguarde a decisão antes de avançar. Se pedir ajuste, reavalie o resultado.
Não reabra riscos já aceitos sem mudança relevante. Preserve as aprovações normais do AI-DLC.
O Viajante nunca aprova nem reprova por conta própria.
