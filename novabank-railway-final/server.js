const express = require('express');
const path = require('path');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));
// Compatibilidade: permite hospedar os arquivos visuais também na raiz do repositório.
app.use(express.static(__dirname));

const profile = { name: 'Mikael Ferreira', id: 'NV-8F42-K9M', balance: 12480.65, level: 'Platinum' };
let transactions = [
  { id: 1, type: 'Recebimento', name: 'Pagamento recebido', value: 2850, date: 'Hoje, 09:42', icon: '↓', positive: true },
  { id: 2, type: 'Pagamento', name: 'Nova Store', value: -189.9, date: 'Ontem, 18:23', icon: '↑', positive: false },
  { id: 3, type: 'Investimento', name: 'Rendimento Nova+', value: 64.32, date: '23 jul, 08:10', icon: '↗', positive: true }
];
const store = {
  notifications: [{ title: 'Bem-vindo à NovaBank', type: 'Sistema', read: false }, { title: 'Meta atualizada', type: 'Metas', read: false }],
  goals: [{ name: 'Viagem dos sonhos', saved: 4320, target: 8000 }],
  pockets: [{ name: 'Reserva Nova', saved: 1180, target: 3000 }],
  cards: [{ name: 'Nova Platinum', number: '4587 •••• •••• 2941', limit: 5000, frozen: false }],
  sessions: [{ device: 'Windows · São Paulo', active: true, date: 'Agora' }],
  logs: []
};

app.get('/api/dashboard', (_, res) => res.json({ profile, transactions }));
app.get('/api/center', (_, res) => res.json({ ...store, profile, transactions }));
app.post('/api/action', (req, res) => {
  const { action, payload = {} } = req.body;
  const log = { id: Date.now(), action, date: new Date().toLocaleString('pt-BR'), payload };
  store.logs.unshift(log);
  if (action === 'goal:create') store.goals.push({ name: payload.name || 'Nova meta', saved: 0, target: Number(payload.target) || 1000 });
  if (action === 'pocket:create') store.pockets.push({ name: payload.name || 'Novo cofrinho', saved: 0, target: Number(payload.target) || 500 });
  if (action === 'card:freeze') store.cards[0].frozen = !store.cards[0].frozen;
  if (action === 'notification:read') store.notifications.forEach(n => n.read = true);
  if (action === 'backup:export') return res.json({ ok: true, message: 'Backup demonstrativo preparado.', file: JSON.stringify({ profile, transactions, store }) });
  res.json({ ok: true, message: 'Ação demonstrativa realizada.', state: store });
});
app.post('/api/transfer', (req, res) => {
  const { recipient, amount, description } = req.body;
  const value = Number(amount);
  if (!recipient || !Number.isFinite(value) || value <= 0) return res.status(400).json({ error: 'Dados invalidos.' });
  if (value > profile.balance) return res.status(400).json({ error: 'Saldo insuficiente.' });
  profile.balance -= value;
  const transaction = { id: Date.now(), type: 'Transferencia', name: recipient, value: -value, date: 'Agora', icon: '↑', positive: false, description };
  transactions.unshift(transaction);
  store.notifications.unshift({ title: `Transferência para ${recipient} concluída`, type: 'Transferência', read: false });
  res.json({ transaction, profile, code: `NB-${Date.now().toString(36).toUpperCase()}` });
});
app.get('*', (_, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));
app.listen(port, '0.0.0.0', () => console.log(`NovaBank running on ${port}`));
