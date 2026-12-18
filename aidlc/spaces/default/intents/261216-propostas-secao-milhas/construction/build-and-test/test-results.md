# Resultados de teste

## Execution

- `npx --no-install playwright test --workers=3 --reporter=dot` — 95 aprovados em 14,8 s após a escolha de Inspire-se, incluindo 5 cenários das propostas e 90 regressões.
- `aidlc engine sensor-traceability --stage build-and-test` — aprovado, sem lacunas.
- Prévia local aberta no Chrome em `/proposta/proposta.html`.

## Known Limitations

A primeira execução com seis processos falhou na verificação de visibilidade de #costa em Cruzeiros. A suíte completa passou com três processos sem mudanças de código entre execuções.
