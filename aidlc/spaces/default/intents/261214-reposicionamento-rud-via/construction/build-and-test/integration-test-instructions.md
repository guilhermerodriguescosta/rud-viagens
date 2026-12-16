# Instruções de teste de integração

## Ambiente

Use a instalação e o Chromium descritos nas [instruções de build](build-instructions.md). A configuração Playwright inicia o servidor estático na porta 4173 e exige que ela esteja livre para iniciar uma nova execução.

## Execução

```sh
npx --no-install playwright test tests/u1-home-consultoria/
npx --no-install playwright test tests/u2-cruzeiros/
npx --no-install playwright test tests/u3-passagens-experiencia/
npx --no-install playwright test tests/u4-aventuras-catalogo/
npx --no-install playwright test --workers=3 --reporter=dot
```

## Cobertura esperada e dados

- U1. Home, jornada da consultoria, foco do menu e composição de contato.
- U2. Home → Cruzeiros → MSC/Costa → retornos, galeria, créditos e contato.
- U3. Passagens, anúncio da experiência, catálogo → São Sebastião → catálogo e CTAs da oferta.
- U4. Home → destaques → rotas do catálogo, estados sem catálogo e regressão dos CTAs das quatro unidades.

As jornadas usam dados locais do site e interceptações do Playwright para simular falhas de imagens, catálogo e compositor. Intercepte as saídas de WhatsApp durante a verificação. Execute a regressão completa com zero falhas. A estratégia Standard deste plano usa cobertura por requisito e jornada.

Para repetir a comparação móvel, carregue a home em Chromium em 360 × 800 CSS px com cache desabilitado nas duas revisões. Registre as requisições no topo e após a rolagem, o escudo visível, as capas requisitadas e eventuais falhas.
