# Componentes

| Componente | Responsabilidade e dependências |
|---|---|
| Home | index.html, menu e três destaques de script.js. Usa Catálogo e Contato. |
| Catálogo | destinos.html, catalog.js e cartões de script.js. Aponta para Destinos e Cruzeiros. |
| Destinos | Bonito, Chapada das Mesas, Chapada Diamantina, Foz do Iguaçu, Jalapão, Lençóis Maranhenses, Morro de São Paulo, São Sebastião e Vale do Pati. Dependem de styles.css, galeria, script.js e Contato. |
| Contato | contato-whatsapp.js compõe o endereço. script.js associa dados editoriais a ações. |
| Cruzeiros | cruzeiros.html, costa-diadema.html e msc-musica.html. Página principal usa catálogo, cruzeiros-fotos.js, cruzeiros.js, cruzeiros.css e Contato. |
| Serviços | consultoria-milhas.html e seguro-viagem.html usam script.js. A primeira também importa o compositor. |
| Proposta | Prévia de milhas com alternância por teclado e preservação da posição de rolagem. Reutiliza scripts da home. |
| Testes | Playwright, Chromium e servidor estático de tests/support/. |
