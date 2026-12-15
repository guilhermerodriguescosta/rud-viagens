# Decisões de tecnologia — U2 Cruzeiros

| Decisão | Motivo |
| --- | --- |
| HTML em pt-BR, CSS responsivo e JavaScript nativo | A U2 evolui as duas rotas do site estático e mantém os componentes e controles do navegador. |
| Dados locais em `RUD_CATALOG.cruiseCompanies` e composição por `window.RUD_CONTATO.compor` | A fronteira C1/C6 mantém a configuração oficial compartilhada. Na página de cruzeiros, dados e compositor carregam antes do script de renderização, com `defer` em ordem de documento. |
| Imagens locais e galeria existente | O acervo aprovado atende ao destaque e às companhias. A página conserva navegação e textos quando um recurso de mídia falha. |
| Verificação em navegador na prévia local | Permite conferir tamanhos de tela, teclado, falhas de recursos e destino do CTA. A decisão de publicação pública é separada. |

A unidade entrega arquivos estáticos na infraestrutura existente. As dependências de execução são o navegador, os arquivos servidos com a página e a abertura do endereço do WhatsApp por ação explícita do visitante.

## Sources

- [Desenho funcional](../functional-design/functional-spec.md), [contratos de integração](../../../inception/contract-design/contract-summary.md) e [tecnologias inventariadas](../../../../../codekb/rud-viagens/technology-stack.md).
