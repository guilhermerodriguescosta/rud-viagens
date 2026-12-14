# Qualidade do código

A inspeção estática não identificou teste automatizado, configuração de cobertura, lint, pipeline de CI da aplicação ou README raiz. Há documentação de créditos e fontes em `assets/`. Nenhum programa, build ou teste do projeto foi executado.

| Observação | Consequência para o reposicionamento |
| --- | --- |
| O menu da home mora no HTML. Os cabeçalhos dos roteiros carregados com `script.js` são substituídos pelo próprio script | Revisar cabeçalho e links com e sem JavaScript para evitar rótulos e destinos divergentes |
| A home usa as seis primeiras entradas do mesmo catálogo usado em `destinos.html` | Reordenar dados altera imediatamente os destaques |
| Links de WhatsApp são preenchidos em execução | Checar presença e mensagem das chamadas. Sem JavaScript, os elementos dependentes ficam sem URL |
| As seções `#msc` e `#costa` de cruzeiros são geradas em execução | Preservar os fragmentos usados pelas páginas de navios e verificar navegação direta |
| CSS responsivo mora em CSS compartilhado, CSS local e estilos inseridos no DOM | A mudança de cabeçalho deve ser conferida junto dos atalhos flutuantes em telas estreitas |
| Variação de formatação e sufixos de cache nos arquivos estáticos | Conferir a versão efetivamente carregada durante a revisão |

O acervo foi acompanhado por caminho e papel de cada coleção. A leitura não comprova funcionamento em produção, acessibilidade em navegador, qualidade visual das fotos ou disponibilidade comercial.
