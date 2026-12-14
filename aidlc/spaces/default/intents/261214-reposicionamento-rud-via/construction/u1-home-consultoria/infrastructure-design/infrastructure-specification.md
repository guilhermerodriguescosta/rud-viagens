# Especificação de infraestrutura — U1 Home e Consultoria

## Deployment

| Faceta | Escolha | Motivo |
| --- | --- | --- |
| Execução | HTML, CSS, JavaScript, mídia e páginas existentes, servidos como arquivos estáticos. | A U1 não depende de servidor de aplicação, banco ou serviço de cadastro. |
| Rede | Prévia de testes vinculada apenas ao loopback. Produção usa o domínio existente com HTTPS. O WhatsApp é aberto no navegador por ação do visitante. | Permite testar localmente a navegação real e verificar o link externo sem enviar mensagens. |
| Arquivos | Git versiona os arquivos do site. A prévia usa o checkout da U1 e disponibiliza somente arquivos públicos necessários ao site. | A prévia reproduz as rotas relativas sem expor o repositório, os planos ou os relatórios de teste pelo servidor local. |
| Ambientes | Desenvolvimento e prévia locais. Produção usa o GitHub Pages de `master`, na raiz, com o domínio `rudviagens.com`. | A configuração de Pages foi consultada nesta etapa. A revisão em prévia e a publicação pública têm decisões próprias. |
| Infraestrutura como código | Aproveitar a configuração de Pages, `CNAME` e `.nojekyll` existentes. | A U1 só precisa do servidor local de teste e da hospedagem estática que já existe. |
| Capacidade | Um servidor de arquivos local por execução de teste e os navegadores da suíte. A hospedagem pública mantém a configuração existente. | O escopo da U1 é a jornada em navegador. |

## Infrastructure Services

| Serviço | Papel | Configuração | Observação |
| --- | --- | --- | --- |
| Servidor HTTP da prévia | Servir páginas, estilos, scripts e imagens para Playwright | Loopback, porta definida pela configuração de teste, processo iniciado e encerrado pela execução da suíte. | Permitir as páginas públicas, os scripts e estilos compartilhados e os ativos necessários. Usar o checkout da unidade como origem. |
| GitHub Pages | Hospedagem estática | Publicação a partir de `master` na raiz. HTTPS ativo no domínio existente. | Enviar alterações ao ramo de publicação aciona a publicação pública. |
| DNS existente | Resolver o domínio público | Domínio de produção `rudviagens.com`. | Preservar o domínio registrado em `CNAME`. |

## Shared Infrastructure

| Recurso | Responsável | Unidades consumidoras | Limite de acesso |
| --- | --- | --- | --- |
| Prévia e configuração de testes | U1 | U1 a U4 | Executadas em cada checkout local, vinculadas ao loopback. |
| Hospedagem e domínio | Responsável pela publicação | U1 a U4 | Leitura pública. Escrita no ramo de publicação fica com quem tem acesso ao repositório e autorização de publicar. |
| Acervo e scripts do site | U1 para a base compartilhada, demais unidades para suas áreas | U1 a U4 | Arquivos públicos do site. Diagnósticos de clientes ficam no atendimento. |

[Desenho de desempenho](../nfr-design/performance-design.md) · [Segurança](../nfr-design/security-design.md) · [Componentes lógicos](../nfr-design/logical-components.md) · [Componentes do domínio](../../../inception/domain-design/components.md)
