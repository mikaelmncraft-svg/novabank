# NovaBank — Demo

Interface demonstrativa de banco digital. Nenhuma operacao, saldo, cartao, QR ou comprovante possui validade financeira.

## Recursos incluídos

Dashboard, carteira, transferências por ID, pagamentos móveis simulados, QR interno, recebimentos, comprovantes, extrato, cartões virtuais, investimentos, empréstimos, metas, cofrinhos, cashback, estatísticas, agendamentos, notificações, perfil, segurança, configurações, ajuda, administração, conquistas, calendário, backup e status do sistema.

Todos os fluxos operam exclusivamente com dados demonstrativos em memória. O projeto não integra Pix, instituições, cartões, e-mail, câmera, biometria, QR externo ou qualquer meio de pagamento real.

## Executar localmente

```bash
npm install
npm start
```

Abra `http://localhost:3000`.

## Railway

1. Crie um projeto no Railway e conecte este diretorio a um repositorio GitHub, ou envie-o pelo CLI.
2. O Railway detecta Node.js automaticamente.
3. O comando de inicio ja esta definido em `railway.toml`: `npm start`.

O servidor usa a variavel `PORT` que o Railway fornece.
