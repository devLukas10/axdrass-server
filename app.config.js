module.exports = {
    apps: [
        {
          name: 'inoMarkets Lda server',         // Nome do seu aplicativo
          script: './server.js',      // Caminho para o seu script principal
          cron_restart: "0 22 * * 1-5", // Reiniciar a cada 1 minuto
          watch: false,            // Desabilita a observação de arquivos
          max_memory_restart: '4G'
        }
    ]
}