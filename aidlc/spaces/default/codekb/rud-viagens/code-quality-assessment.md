# Qualidade e riscos

## Test Coverage
Há 19 arquivos de especificações Playwright. São quatro de home e consultoria, quatro de Cruzeiros, quatro de passagens e experiência, cinco de aventuras e catálogo e um para cada conjunto de propostas de Milhas e refinamento dos destinos. A configuração usa Chromium e preserva rastros de falha. Não há percentual de cobertura configurado. A análise foi estática e não executou testes.

Em tests/u2-cruzeiros, contato-cruzeiros verifica mensagens específicas, alternativas e número inválido. home-cruzeiros cobre menu e dimensões. jornada-cruzeiros percorre a galeria e o contato. pagina-cruzeiros cobre âncoras, conteúdo e retorno do foco.

## Linting, CI/CD e documentação
Não foram encontradas configuração de lint, rotina de integração contínua ou documentação geral em README na raiz. Há comentários locais e créditos de imagens em assets/galerias/CREDITOS.md. O arquivo não comprova direitos para novas imagens.

## Technical Debt
1. A chave de distinctRoutes em roteiros/cruzeiros.js ignora ship. O percurso de três noites Santos–Búzios–Santos ocorre em quatro navios MSC. Preservar os quatro vínculos ao apresentar comparações.
2. script.js e contato-whatsapp.js contêm o telefone. Verificar os dois caminhos em qualquer mudança de canal.
3. A raiz e o diálogo de Cruzeiros são únicos. Testar troca de painéis, foco, nomes de âncoras e ausência de sobreposição se forem criadas cinco alternativas.
4. O servidor de teste aceita somente caminhos previstos. Validar que a prévia abre diretamente e que os recursos relativos continuam acessíveis.

## Riscos da simplificação da home
- Diferenciais, Sobre, Serviços e Dúvidas repetem planejamento, personalização, destinos, passagens e contato. Sobre apresenta os responsáveis pela agência, Serviços identifica ofertas como seguro e hospedagem e Dúvidas explica condições de atendimento. Esses conteúdos cumprem funções distintas.
- Contar os convites ao WhatsApp inclui ações do HTML e o botão fixo injetado. Verificar comportamento para contato temático, geral e indisponível.
- A inspeção dos testes da home identificou casos de âncoras, foco, teclado, navegação responsiva, caminhos de exploração e contato. Nenhum teste foi executado no recorte atual. A inspeção não confirma cobertura dos cortes editoriais.
