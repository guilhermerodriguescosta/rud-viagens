# Dependências

| Consumidor | Dependências |
| --- | --- |
| Home e catálogo | `styles.css`, `catalog.js`, `script.js`, imagens e ícones locais |
| Detalhes com comportamento compartilhado | `../styles.css`, `../script.js`, e, conforme a página, imagens locais |
| Cruzeiros | `../styles.css`, `cruzeiros.css`, `../catalog.js`, `cruzeiros-fotos.js`, `cruzeiros.js`, `../script.js`, coleções locais |

Na home, `contato-whatsapp.js` antecede `script.js` e fornece o compositor para as chamadas por assunto. O destino da consultoria é um link relativo no HTML.

A ordem dos scripts importa: dados antecedem a renderização e os CTAs gerados por cruzeiros antecedem a configuração de links de atendimento. Não há bibliotecas de terceiros importadas pelos documentos inspecionados. WhatsApp, Instagram e fontes/licenças de imagens são destinos externos de navegação.
