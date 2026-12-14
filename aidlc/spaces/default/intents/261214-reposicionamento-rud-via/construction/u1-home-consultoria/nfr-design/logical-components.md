# Componentes e limites da U1

| Componente | Responsabilidade | Dependências e isolamento |
| --- | --- | --- |
| Home e página de consultoria | Conteúdo da oferta, links internos e representação acessível dos estados. | O entendimento da oferta e a navegação básica sobrevivem à falha de fotos ou do componente de contato. |
| Navegação compartilhada | Ordem parcial do menu, rotas, âncoras e controles do menu compacto. | Links internos são HTML e permanecem utilizáveis sem a função de contato. |
| Componente de contato | Resolver destinatário e fornecer estado, rótulo e endereço completos. | Usa configuração editorial local. Não é pré-requisito para carregar conteúdo ou links internos. |
| Acervo local | Escudo, fotografias, dimensões, textos alternativos e créditos. | Falha de uma foto não impede ler a oferta. |
| Navegador e WhatsApp | O navegador abre o endereço externo e o visitante decide se envia a mensagem. | O site não depende do WhatsApp para carregar as páginas e o teste intercepta a navegação externa. |

As páginas, estilos, scripts e o acervo usam a mesma hospedagem estática. A autonomia dos componentes é de carregamento e navegação no navegador. A U1 não requer servidor de aplicação ou banco de dados.

[Escolhas de tecnologia](../nfr-requirements/tech-stack-decisions.md) · [Desenho funcional](../functional-design/functional-spec.md) · [Contratos entre unidades](../../../inception/contract-design/contract-summary.md)
