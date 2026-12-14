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
