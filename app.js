module.exports = {
    apps: [
        {
          name: 'axdrass-server',         // Nome do seu aplicativo
          script: './server.js',      // Caminho para o seu script principal
          cron_restart: "0 22,0  * * 1-5", // Reiniciar às 22:00 e 00:00, de segunda a sexta
          watch: false,            // Desabilita a observação de arquivos
          max_memory_restart: '1G'  // Reiniciar quando o uso de memória atingir 1GB
        }
    ]
}