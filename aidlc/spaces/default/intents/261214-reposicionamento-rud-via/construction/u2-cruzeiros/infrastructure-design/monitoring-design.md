# Monitoramento e evidências em prévia — U2 Cruzeiros

## Métricas e evidências

| Indicador | Fonte | Critério | Quando medir |
| --- | --- | --- | --- |
| Navegação e metadados (NFR1.1, NFR3.1) | Playwright e inspeção visual | Destinos, retornos, âncoras e metadados esperados nas duas páginas. Menu e galeria mantêm foco e interação previstos. | Antes da revisão da unidade. |
| Arquivos públicos (NFR2.1, NFR4.1) | Requisições e respostas do navegador na prévia | Zero erros em recursos locais necessários no fluxo nominal, incluindo abertura da galeria. Imagens sob demanda quando aplicável e sem duplicação no primeiro enquadramento móvel. | Na prévia da U2. A U4 registra a checagem final da home integrada. |
| Atendimento (NFR3.2, NFR3.3) | Navegação interceptada no navegador | Destino HTTPS, número oficial, mensagem decodificada e rótulos esperados nos CTAs da home, MSC e Costa. Testar, na home e na página, contato geral válido e texto inerte em caso de indisponibilidade. Zero aberturas sem clique. | Em prévia, no fluxo nominal e com falhas simuladas. |
| Confirmação após publicação autorizada | Navegador no domínio público | Home, página interna, âncoras e arquivos de mídia necessários acessíveis. | Após observar o término da publicação. |

## Alertas, histórico e rastreamento

| Sinal | Ação |
| --- | --- |
| Falha nominal em teste ou inspeção | Registrar o percurso e o recurso afetado no resultado da unidade e corrigir antes de integrar. |
| Falha simulada | Registrar o cenário separadamente do fluxo nominal, com os elementos que permaneceram utilizáveis. |
| Falha no domínio após publicação | Registrar URL, sintoma e versão servida. Acionar o responsável pela publicação para avaliar correção ou reversão. |
| Rastreamento de teste | Usar os relatórios do Playwright e o trace local de falhas. Registrar destino, estado e resultado sem dados de conversa de visitantes. |

## Sources

- [Desenho de desempenho](../nfr-design/performance-design.md), [desenho de segurança](../nfr-design/security-design.md) e [requisitos da intenção](../../../inception/requirements-analysis/requirements.md).
