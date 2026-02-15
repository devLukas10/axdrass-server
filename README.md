# AXDRASS SERVER
Backend principal da plataforma de trading Forex **Axdrass**.

Servidor responsável por autenticação, segurança, geração de velas (candlesticks), processamento de ticks, execução de ordens, conexão via WebSocket e sistema de backup automático.

---

## 📌 Visão Geral

O **axdrass-server** é um servidor de alta performance projetado para ambientes financeiros em tempo real.

Principais responsabilidades:

- Autenticação segura (JWT + Refresh Token)
- Engine de trading
- Processamento de dados Forex (ticks)
- Geração automática de velas
- Comunicação em tempo real via WebSocket
- Sistema de backup automático
- Logs e monitoramento

---

## 🏗️ Estrutura do Projeto

axdrass-server/ │ ├── src/ │   ├── auth/ │   ├── security/ │   ├── trading/ │   ├── market/ │   ├── candles/ │   ├── websocket/ │   ├── backup/ │   ├── database/ │   └── config/ │ ├── logs/ ├── backups/ ├── .env ├── package.json └── server.ts

---

## 🔐 Autenticação

- JWT (Access Token)
- Refresh Token
- Hash seguro de senha (bcrypt/argon2)
- Rate limit
- Proteção contra brute force
- Validação obrigatória no WebSocket

Fluxo básico:

1. Login
2. Geração de Access + Refresh
3. Validação de token nas rotas protegidas
4. Renovação automática de sessão

---

## 📊 Geração de Velas

As velas são geradas a partir de ticks em tempo real.

Timeframes suportados:

- 1s
- 1m
- 5m
- 15m
- 1h
- 4h
- 1d

Estrutura padrão:

```ts
{
  symbol: "EURUSD",
  timeframe: "1m",
  open: number,
  high: number,
  low: number,
  close: number,
  volume: number,
  timestamp: number
}

As velas são:

Atualizadas em tempo real

Persistidas no banco

Distribuídas via WebSocket



---

⚡ WebSocket

Responsável por:

Atualização de preços

Atualização de velas

Execução de ordens

Atualização de saldo

Notificações


Eventos principais:

subscribe:symbol
unsubscribe:symbol
tick:update
candle:update
place:order
cancel:order
balance:update

Todas as conexões exigem token válido.


---

📈 Engine de Trading

Suporte para:

Ordens Market

Ordens Limit

Stop Loss

Take Profit

Cálculo de margem

Cálculo de PnL

Histórico de operações



---

🛡️ Segurança

Helmet

CORS configurável

Sanitização de inputs

Logs de atividades suspeitas

Proteção contra SQL Injection

Criptografia de dados sensíveis



---

💾 Backup Automático

Backup periódico

Backup incremental

Compressão automática

Restauração simplificada


Configuração via .env:

BACKUP_INTERVAL=3600000

Arquivos armazenados em:

/backups


---

🗄️ Banco de Dados

Compatível com:

PostgreSQL

MongoDB

Redis (cache e sessões)



---

⚙️ Variáveis de Ambiente

PORT=5000
JWT_SECRET=your_secret
JWT_REFRESH_SECRET=your_refresh_secret

DB_HOST=localhost
DB_PORT=5432
DB_NAME=axdrass
DB_USER=postgres
DB_PASS=password

WEBSOCKET_PORT=6001
BACKUP_INTERVAL=3600000


---

🚀 Instalação

git clone https://github.com/seu-org/axdrass-server.git
cd axdrass-server
npm install

Rodar em desenvolvimento:

npm run dev

Rodar em produção:

npm run build
npm start


---

📦 Escalabilidade

Suporte a Docker

Escalável horizontalmente

Redis Pub/Sub

Balanceamento via Nginx

Multi-worker



---

📄 Licença

Proprietary – Axdrass Trading Platform.

Se quiser, posso criar também:

- Versão enterprise mais formal  
- Versão para investidores  
- Versão open-source pública  
- Arquivo `ARCHITECTURE.md`  
- Documento técnico detalhado da engine de trading  

Só dizer qual formato prefere.
