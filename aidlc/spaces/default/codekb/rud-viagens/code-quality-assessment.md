# Qualidade do código

## Cobertura observada
18 arquivos de especificações em cinco grupos. A prévia verifica abas e rolagem. U1 cobre menu, consultoria e contato. U2 cobre cruzeiros. U3 cobre passagens e roteiro. U4 verifica home, catálogo, atendimento, qualidade e rede. Em tests/u4-aventuras-catalogo/qualidade.spec.mjs:59, Lençóis integra a verificação de metadados. O teste de atendimento intercepta wa.me para evitar envio real.

Não foram executados testes, compilação ou medição de cobertura. Não há configuração visível de lint, integração contínua ou cobertura percentual. A documentação de imagens inclui assets/galerias/CREDITOS.md.

## Riscos para o piloto
1. script.js:169 substitui o cabeçalho e compara o nome do arquivo a uma lista fixa. Uma variante pode voltar para Experiências em vez de Todos os destinos. Verificar cada retorno.
2. O contato de aventuras no corpo fornece a mensagem do cabeçalho. Validar ambos e conferir o comportamento sem compositor.
3. A página de Lençóis está em uma linha. Alterações editoriais extensas dificultam a revisão. Algumas descrições de fotos só indicam o número da imagem. Conferir cada texto alternativo com a foto.
4. A galeria usa estilos injetados e diálogo compartilhado. Conferir teclado, toque e fechamento. O servidor local limita os formatos de caminho dentro de roteiros/ a arquivos diretos HTML, CSS ou JS.
5. Mudanças globais podem afetar a home e o catálogo. Repetir a jornada nos dois tamanhos de tela antes da adaptação.
