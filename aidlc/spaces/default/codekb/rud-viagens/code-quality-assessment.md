# Qualidade do código

O manifesto atual declara Playwright 1.66.0 e não define scripts npm. Os CTAs da home têm identificadores de teste. A configuração de cobertura, o pipeline e a suíte ficaram fora da análise focada. Há documentação de créditos e fontes em `assets/`. Nenhum programa, build ou teste do projeto foi executado.

| Observação | Consequência para o reposicionamento |
| --- | --- |
| O menu da home mora no HTML. Os cabeçalhos dos roteiros carregados com `script.js` são substituídos pelo próprio script | Revisar cabeçalho e links com e sem JavaScript para evitar rótulos e destinos divergentes |
| A home monta destaques com três chaves explícitas no script compartilhado | Alterar as chaves ou os dados dessas entradas altera os destaques |
| Links de WhatsApp são preenchidos em execução | Checar presença e mensagem das chamadas. Sem JavaScript, os elementos dependentes ficam sem URL |
| As seções `#msc` e `#costa` de cruzeiros são geradas em execução | Preservar os fragmentos usados pelas páginas de navios e verificar navegação direta |
| CSS responsivo mora em CSS compartilhado, CSS local e estilos inseridos no DOM | A mudança de cabeçalho deve ser conferida junto dos atalhos flutuantes em telas estreitas |
| Variação de formatação e sufixos de cache nos arquivos estáticos | Conferir a versão efetivamente carregada durante a revisão |

Para comparar propostas sem a foto da seção de milhas, verificar a ocupação da grade em tela ampla, a navegação por teclado e os links relativos da página aninhada.

O acervo foi acompanhado por caminho e papel de cada coleção. A leitura não comprova funcionamento em produção, acessibilidade em navegador, qualidade visual das fotos ou disponibilidade comercial.
