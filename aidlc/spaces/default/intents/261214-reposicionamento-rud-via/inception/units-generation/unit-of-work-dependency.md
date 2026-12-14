# Dependências das unidades

```yaml
units:
  - name: u1-home-consultoria
    kind: ui
    depends_on: []
  - name: u2-cruzeiros
    kind: ui
    depends_on: [u1-home-consultoria]
  - name: u3-passagens-experiencia
    kind: ui
    depends_on: [u1-home-consultoria]
  - name: u4-aventuras-catalogo
    kind: ui
    depends_on: [u1-home-consultoria, u2-cruzeiros, u3-passagens-experiencia]
```

| Unidade | Depende de | Integração que precisa estar disponível |
| --- | --- | --- |
| U1 | Site atual | Home, página existente de consultoria, acervo e configuração atual do contato. O percurso roda com as alterações da própria unidade. |
| U2 | U1 | Ordem e navegação compartilhadas para inserir Cruzeiros, além do contrato de WhatsApp para os botões existentes e dinâmicos. |
| U3 | U1 | Ordem e navegação compartilhadas para inserir Passagens aéreas e Experiências, área reservada dos destaques e contato por assunto. O cartão existente de São Sebastião é atualizado sem depender do trabalho de aventuras. |
| U4 | U1, U2, U3 | Menu e ofertas disponíveis para a verificação integrada, WhatsApp geral de U1 para a contingência do catálogo vazio e oferta de São Sebastião já distinguida no catálogo. |

U2 e U3 são independentes entre si. Cada uma precisa funcionar com U1 e a versão existente do site. Se as duas tocarem na home, usar seções HTML delimitadas para reduzir conflitos. A prática aprovada prevê revisão e integração local em sequência. Nenhum ramo deste mapa define a ordem econômica de entrega.

## Sources

- [Limites das unidades](unit-of-work.md), [arquitetura](../domain-design/components.md) e [práticas](../practices-discovery/team-practices.md)
