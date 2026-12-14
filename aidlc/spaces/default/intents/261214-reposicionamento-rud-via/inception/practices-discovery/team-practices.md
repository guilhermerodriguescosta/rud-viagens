# Práticas da equipe

## Way of Working

Trabalhamos em sequência e integramos cada unidade diretamente em `master` no repositório local após a revisão.

- **Integration branch**: master

## Walking Skeleton

Na primeira unidade, validamos um percurso navegável da home até uma página existente e, a partir dela, até o botão de atendimento pelo WhatsApp. Conferimos esse percurso antes de ampliar a navegação para as demais páginas.

## Testing Posture

- **Methodology**: test-after
- **Methodology evidence**: A entrevista confirmou que as verificações manuais e automatizadas vêm depois da implementação de cada unidade.
- **Ordering**: Implementamos cada unidade e, antes da revisão, executamos verificações manuais e automatizadas dos fluxos alterados.
- **Verificações manuais**: Abrimos a prévia local em desktop e celular e conferimos menu, links, âncoras, imagens e botão de WhatsApp, conforme o fluxo alterado.
- **Automação**: Cobrimos os fluxos alterados de cada unidade. A ferramenta será definida no planejamento da implementação.

## Deployment

Revisamos cada unidade em prévia local e decidimos separadamente quando publicar no domínio público. Antes de enviar mudanças por um caminho que possa disparar publicação, verificamos a origem e o gatilho configurados no GitHub Pages. Se o Pages publicar a partir de `origin/master`, o envio para esse destino fica para a decisão de publicação.

## Code Style

Seguimos a formatação e as convenções observáveis nos arquivos existentes de HTML em pt-BR, CSS e JavaScript nativos.
