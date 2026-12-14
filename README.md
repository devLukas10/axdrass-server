# Axdrass Server

Backend principal da plataforma de trading **Axdrass**, desenvolvido em **Node.js** para processamento de cotações em tempo real, geração de velas (candlesticks), execução de ordens e comunicação via **WebSocket**.

---

## 🛠️ Stack & Infraestrutura
- **Runtime & Servidor:** Node.js (`server.js`), Express, WebSockets
- **Gerenciamento de Processos & Proxy:** PM2 (`ecosystem.config.js`), Nginx (`nginx.MD`)
- **Integração Mobile / Híbrida:** Capacitor (`capacitor.config.json`)
- **Ativos & Dados:** Ícones de mercado (`public/stock-icons`), camadas de serviço e rotas REST/WS

---

## 🏗️ Estrutura do Projeto

```text
axdrass-server/
├── config/               # Configurações de ambiente e parâmetros do servidor
├── data/                 # Estruturas e armazenamento de dados operacionais
├── indexs/               # Índices e definições de ativos/mercados
├── private/              # Módulos internos e regras restritas de negócio
├── public/stock-icons/   # Ícones estáticos dos ativos financeiros
├── routes/               # Definição das rotas HTTP / API
├── service/              # Regras de negócio, engine de trading e processamento
├── server.js             # Ponto de entrada principal (HTTP + WebSocket)
├── timeFormated.js       # Utilitários de formatação temporal e timeframes
├── ecosystem.config.js   # Configuração de deploy e cluster no PM2
├── capacitor.config.json   # Configuração de integração Capacitor
├── nginx.MD              # Guia/configuração de proxy reverso Nginx
├── test.js               # Scripts de validação e testes locais
└── package.json          # Dependências e scripts NPM

```

---

## ⚡ Funcionalidades Principais

* **Streaming em Tempo Real (WebSocket):** Distribuição contínua de ticks, atualização de preços e estado das velas para os clientes conectados.
* **Processamento de Mercado & Velas:** Agregação de dados por intervalo temporal (`timeFormated.js`) e gerenciamento de ativos (`indexs/`).
* **Engine de Operações:** Rotas (`routes/`) e serviços (`service/`) responsáveis por ordens, validações e atualização de saldo.
* **Pronto para Produção:** Configuração de gerenciamento de processos via **PM2** (`ecosystem.config.js`) e diretrizes de proxy reverso com **Nginx** (`nginx.MD`).

---

## ⚙️ Como Executar Localmente

### Pré-requisitos

* **Node.js** (v18+)
* **PM2** (opcional, para execução em produção: `npm install -g pm2`)

### Passo a passo

```bash
# 1. Clone o repositório
git clone [https://github.com/devLukas10/axdrass-server.git](https://github.com/devLukas10/axdrass-server.git)

# 2. Acesse o diretório do projeto
cd axdrass-server

# 3. Instale as dependências
npm install

# 4. Configure as variáveis de ambiente e parâmetros em config/

# 5. Inicie o servidor
node server.js

```

### Execução com PM2 (Produção)

```bash
pm2 start ecosystem.config.js

```

---

## 📌 Roadmap Técnico

* [x] Servidor HTTP/WebSocket e engine base de negociação
* [x] Configuração de deploy com PM2 e proxy reverso Nginx
* [ ] Padronização de `.env.example` e cobertura de testes automatizados

```

Faltam **4 repositórios** (idealmente seus projetos em **Next.js, React e Expo**). Qual é o **Pin 3**?

```
