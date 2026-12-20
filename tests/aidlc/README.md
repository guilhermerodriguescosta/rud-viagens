# Agente Viajante no AI-DLC

O projeto usa o AI-DLC 2.12.0 com Codex. Para um parecer avulso, use
`$viajante Eu pediria uma proposta para os Lençóis Maranhenses?`.
Para novos trabalhos com especialistas, use `$aidlc --collaborators on <pedido>`.
Esse parâmetro ativa todos os colaboradores previstos, inclusive os de outras etapas.
Em trabalhos existentes, confira a configuração com `$aidlc config get collaborators`.

## Verificação

Abra o Codex na raiz do projeto e envie `$aidlc --doctor` como primeira mensagem.
Sem trabalho ativo, o AI-DLC registra a atividade dos hooks ao receber a mensagem.
Só abrir a sessão não basta. Se necessário, confira em `/hooks` a origem e a confiança
dos comandos. A confiança é local à máquina e ao caminho do projeto.

Na raiz, execute os comandos abaixo. O teste de integração usa Bun 1.3.10 para importar
os módulos TypeScript do framework. O uso normal do agente requer apenas o AI-DLC e o Codex.

```sh
aidlc doctor
aidlc engine graph compile --check
bun tests/aidlc/verificar-viajante.mjs
```

O teste compara a persona do motor com o papel Codex e verifica os participantes
e a leitura de contexto com colaboração ligada e desligada. Em um fluxo real,
confira também se o parecer chega antes da aprovação, se o design é avaliado uma
única vez por versão e se o QA separa os testes técnicos da experiência do cliente.

## Atualização

O AI-DLC protege cinco arquivos personalizados. Uma atualização por `aidlc config`
pode parar para preservar as alterações. Antes de atualizar, mantenha uma cópia
versionada das personalizações. Evite `--force`, que pode apagá-las.

Ao reconciliar uma nova versão, preserve a entrada `viajante` em
`.codex/tools/data/agent-tiers.json` e a participação de `aidlc-viajante-agent` em
`support_agents` nas definições de `requirements-analysis`, `rough-mockups`,
`refined-mockups` e `build-and-test`. Preserve os responsáveis e demais apoios da
nova versão. A revisão de protótipos iniciais só substitui a de design refinado
quando for a única revisão visual prevista. Regenere o grafo com
`aidlc engine graph compile` e repita as verificações acima.
