# Entrega da U4 Aventuras e Catálogo

1. Preparar a prévia em loopback com o servidor estático configurado no Playwright e validar o código no checkout da unidade.
2. Executar os testes integrados de navegação, catálogo, atendimento e mídia. Conferir fluxos nominais, retirada e ausência de entradas, indisponibilidade de atendimento e rotas públicas. Interceptar o WhatsApp nos testes para conferir destino e mensagem.
3. Registrar a checagem de desempenho em 360 × 800 CSS px com cache desabilitado, comparando rede e posição das capas antes e após a rolagem.
4. Abrir a prévia local em desktop e celular para revisão. Integrar a revisão local conforme as práticas do projeto. Qualquer envio que dispare GitHub Pages depende de uma decisão de publicação depois de confirmar origem e gatilho.
5. Em caso de regressão após integração, preparar a reversão do commit da unidade e repetir a verificação das rotas locais. Se a revisão estiver publicada, a promoção da reversão segue a mesma decisão de publicação.

O fluxo usa distribuição estática e a configuração de acesso do repositório. O código cliente e os testes usam a configuração pública de atendimento e dispensam credenciais novas.

## Sources

- [Desenho funcional](../functional-design/functional-spec.md)
- [Contratos](../../../inception/contract-design/contract-summary.md)
- [Práticas da equipe](../../../inception/practices-discovery/team-practices.md)
