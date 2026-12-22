# Dependências

## Dependências internas
Na página de Cruzeiros, a ordem declarada nas linhas 52–56 é catalog.js → cruzeiros-fotos.js → contato-whatsapp.js → cruzeiros.js → script.js. Os scripts compartilham o documento. A ausência do catálogo deixa as companhias sem opções. A ausência do compositor mantém a ação da companhia inerte.

O atributo id de cada seção deve corresponder a company.id. O nome do navio ou porto deve corresponder à chave em RUD_CRUISE_PHOTOS. Alterar acentuação ou nome apenas em um arquivo pode desligar a galeria. Caminhos de fotos relativos a ../assets/ dependem da posição da página.

## Dependências externas
WhatsApp e Instagram são destinos de navegação. O catálogo não depende de chamadas às operadoras. Durante os testes, @playwright/test usa playwright e playwright-core. tests/support/serve-static.mjs usa os módulos fs, http, path e url do Node.

## Limite de alteração
Mudanças no catálogo, estilos gerais e contato podem atingir outras páginas. A prévia de Milhas é um precedente para comparação com abas, mas seu script pressupõe uma barra .compare, o cabeçalho e a seção seguinte #cruzeiros.

## Dependências da home
`index.html` usa `styles.css` e `milhas.css`. `script.js` consome os dados em `catalog.js` e o compositor de `contato-whatsapp.js`. Os alvos do menu precisam corresponder aos IDs presentes na página. Alterações em seletores globais, menu ou atendimento podem alcançar páginas internas, pois CSS e JS são compartilhados.
