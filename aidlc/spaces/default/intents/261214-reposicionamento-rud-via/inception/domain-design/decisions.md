# Decisões do design de domínio

## ADR-001 — Composição de ofertas com responsabilidades compartilhadas

**Context.** Home, catálogo e cruzeiros compartilham dados em `catalog.js`. `script.js` concentra navegação, cartões e WhatsApp. As novas ofertas de passagens e treinamento e a futura experiência precisam ser apresentadas sem perder os endereços já divulgados.

**Decision.** Manter os cinco limites lógicos descritos em [components.md](components.md) e reutilizar o comportamento existente quando cumprir cada contrato. O catálogo mantém a entrada comercial **Roteiro sob medida — São Sebastião**. A apresentação da home mantém a nova **Experiência Litoral Norte — São Sebastião** como “Em breve”, sem ação comercial. Navegação mantém o endereço do roteiro e os retornos mapeados. A home seleciona as três aventuras por identidade e ordem explícita.

**Consequences.** As mudanças podem ser verificadas por unidade sem exigir migração de URLs. A convivência de código antigo e novo exige conferir a ordem de renderização e inicialização dos links, especialmente em cruzeiros. Testar todos os endereços alterados, o percurso contínuo da home para consultoria e WhatsApp, e os metadados de imagens de todas as páginas envolvidas. O alvo quantitativo de desempenho segue para a etapa de requisitos não funcionais.

**Alternatives Rejected.**

- Reescrever o site como aplicação de página única. Centralizaria a renderização, mas aumentaria a migração de URLs e a dependência de JavaScript para conteúdo.
- Manter implementações isoladas por oferta. Simplificaria o trabalho inicial em cada página, mas multiplicaria regras para links, retornos e WhatsApp.

## ADR-002 — Contato por oferta e medição em intenção futura

**Context.** O visitante precisa chegar ao atendimento oficial com uma mensagem adequada. Nesta etapa, o responsável confirmou que tanto a instrumentação de cliques quanto a integração com Google Analytics ficam para uma intenção futura.

**Decision.** Usar uma composição comum de links de WhatsApp por assunto, com destinatário oficial, mensagem codificada e ação explícita do visitante. Não criar eventos locais, coletor, armazenamento ou integração analítica nesta entrega. O formulário de diagnóstico é enviado pela equipe após o contato.

**Consequences.** O link é verificável sem iniciar uma conversa real. O navegador entrega o controle ao WhatsApp, de modo que o site não comprova envio ou recebimento de mensagem. A falta de medição limita a visibilidade de conversão nesta versão. Manter o host e destinatário fixos e codificar o texto evita misturar mensagens com a estrutura da URL. A ferramenta futura terá avaliação própria antes de transmitir dados.

**Alternatives Rejected.**

- Emitir eventos locais agora. Prepararia uma interface de medição, mas acrescentaria comportamento sem uso nesta entrega e contraria a decisão registrada.
- Incluir Analytics imediatamente. Permitiria observar cliques, mas introduziria configuração, transmissão e validação fora do escopo atual.

## Sources

- [Requisitos](../requirements-analysis/requirements.md), [histórias](../user-stories/stories.md), [mapa aprovado](../refined-mockups/mockups.md) e [decisão sobre medição](domain-design-questions.md).
