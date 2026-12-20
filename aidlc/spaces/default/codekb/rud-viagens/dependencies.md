# Dependências

## Produção
Não há pacote de produção declarado em package.json. A ordem dos scripts clássicos é relevante. Na home e na lista, catalog.js e contato-whatsapp.js precedem script.js. O piloto dispensa catalog.js ao carregar o detalhe diretamente. Os dados de contato em main alimentam também o cabeçalho. A galeria depende da classe gallery-grid e dos arquivos relativos de assets/.

Em Cruzeiros, cruzeiros-fotos.js fornece referências de imagens. cruzeiros.js combina fotos, companhias e dados do compositor. A prévia de milhas depende de arquivos compartilhados da raiz.

## Desenvolvimento
@playwright/test depende de playwright, que depende de playwright-core. O servidor usa módulos nativos Node de arquivos, HTTP, caminhos e URLs. playwright.config.mjs exige uma nova instância local na porta 4173.
