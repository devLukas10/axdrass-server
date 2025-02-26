module.exports = {
    apps: [
        {
          name: 'axdrass-server',         // Nome do seu aplicativo
          script: './server.js',      // Caminho para o seu script principal
          watch: false,            // Desabilita a observação de arquivos
          max_memory_restart: '200MB'  // Reiniciar quando o uso de memória atingir 1GB
        }
    ]
}