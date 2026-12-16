# Resultados de teste

## Execution

- `npx --no-install playwright test` — 95 aprovados em 15,4 s. Inclui os 5 cenários das propostas no Chromium e 90 testes das quatro unidades anteriores.
- `aidlc engine sensor-traceability --stage build-and-test` — aprovado, sem lacunas.
- Prévia local aberta no Chrome em `/proposta/proposta.html`.

## Known Limitations

Na revisão, observou-se que a asserção da segunda chamada pode reaproveitar o aviso exibido pela primeira. O aviso é demonstrativo e o teste confirma que a interação permanece na própria página.
