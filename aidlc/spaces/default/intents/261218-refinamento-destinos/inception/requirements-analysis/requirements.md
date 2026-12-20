# Páginas individuais de destinos terrestres

## Análise da intenção

Quem está escolhendo uma viagem precisa imaginar o que fará no destino, avaliar se a experiência justifica o investimento e entender o que pode combinar com a Rud. O solicitante compara cinco propostas para Lençóis Maranhenses e aprova uma antes da expansão. [intent-statement.md] [scope-document.md] [intent-backlog.md]

## Requisitos funcionais

### Pesquisa e piloto

- **FR1** Antes de desenhar, pesquisar referências públicas de turismo. Registrar os links, o que cada exemplo comunica ao viajante e como a ideia será adaptada sem copiar conteúdo.
- **FR2** Oferecer cinco versões locais identificáveis de Lençóis Maranhenses, cada uma com acesso próprio para celular e computador. Diferenciar composição, sequência e narrativa. Variações apenas de cor ou fonte não contam. Cada versão deve abrir diretamente, sobreviver à recarga e permitir retorno ao catálogo, mesmo com nome de arquivo diferente.

### Experiência e contato

- **FR3** Mostrar para quem é a viagem, o que se pode viver e o que a orientação da Rud agrega. No piloto, contextualizar dunas, lagoas, Atins e Barreirinhas. Separar sugestões, serviços possíveis e condições a confirmar. Explicar a personalização sem prometer inclusões, preços, datas ou duração fixos e sem roteiro diário. Preservar os fatos de cada destino. [Q2]
- **FR4** Preservar a galeria de cada destino, incluindo as 12 imagens do piloto. Uma foto indisponível mantém descrição e espaço reservado sem impedir acesso às demais. Sem fotos válidas, manter texto, contato e navegação utilizáveis.
- **FR5** Um toque ou clique abre diretamente o WhatsApp da Rud com mensagem editável citando o destino correto, inclusive acentos, sem formulário nem envio automático. Exemplo para o piloto — “Olá! Quero saber mais sobre uma viagem personalizada para Lençóis Maranhenses.” Na ausência de dados da oferta, usar o contato geral existente. Com número inválido, exibir atendimento indisponível sem link ativo. [Q3] [api-documentation.md]

### Aprovação e expansão

- **FR6** Registrar qual versão o solicitante aprovou localmente. Se nenhuma agradar, ajustar e reapresentar o piloto antes de replicar. O solicitante decide divergências após ouvir o Rud. [decision-log.md]
- **FR7** Aplicar a escolha ao piloto e aos outros oito destinos terrestres — Bonito, Chapada das Mesas, Chapada Diamantina, Foz do Iguaçu, Jalapão, Morro de São Paulo, São Sebastião e Vale do Pati. Conferir em cada página endereço existente, textos, fotos, mensagem e caminho de volta. [Q1]

## Requisitos não funcionais

Critérios de teste propostos para a validação local, nas cinco versões e depois nas nove páginas finais.

- **NFR1** Usabilidade e acessibilidade — a 360 e 1440 pixels de largura, sem rolagem horizontal da página ou controles sobrepostos. Permitir navegação por teclado com foco visível, descrições das imagens e contraste mínimo de 4,5 para 1 no texto comum.
- **NFR2** Desempenho — não adiar a imagem principal. Carregar sob demanda as fotos fora da primeira tela e reservar suas dimensões. Em três cargas locais sem cache por formato, a mediana do tempo de exibição do maior elemento visível deve ficar em até 2,5 segundos.
- **NFR3** Privacidade e segurança — usar somente o número configurado e o endereço HTTPS do WhatsApp. Verificar o destino e o texto codificado sem enviar mensagens. Não coletar nem persistir dados pessoais ou incluir dados do visitante no texto inicial.
- **NFR4** Confiabilidade — simular falha de imagem e configuração inválida do contato. Verificar os comportamentos previstos e que voltar do WhatsApp não impede a leitura. Sem rede externa, a página servida localmente deve continuar legível sem afirmar que houve envio.
- **NFR5** Manutenção e escala — validar a mesma matriz de navegação, galeria e contato nas nove páginas, com dados próprios. Comparar home, catálogo e Cruzeiros antes e depois nos dois formatos, sem mudança visual ou funcional.
- **NFR6** Diagnóstico — registrar por página e tamanho de tela os resultados, falhas de recursos e erros do navegador. Nas condições normais, exigir zero erros não tratados e zero recursos locais ausentes. Identificar separadamente falhas simuladas.

## Restrições

Usar recursos existentes e referências públicas sem despesas novas. Sem prazo fixo. Preservar a navegação compartilhada e o mecanismo de contato existente. A aprovação é local. [initiative-brief.md] [architecture.md]

## Premissas

A prévia usa o site estático local como base porque o projeto já oferece esse formato. O WhatsApp depende do serviço externo e da configuração do visitante. A validação cobre o link e seu conteúdo, sem garantir entrega.

## Fora do escopo

Mudanças na home, catálogo, seção de Cruzeiros ou navios, publicação, reservas, pagamentos e novos serviços de coleta de dados. [Q1] [scope-document.md]

## Questões em aberto

A escolha visual fica para a comparação das cinco opções. Nenhuma decisão de negócio impede iniciar o desenho.
