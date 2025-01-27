const {server, App} = require('./config/express.config');
App.get('/', (req, res) => res.send('server is running...'));

require('./indexs/streamings');  // start streamings
require('./routes/quotes/post/render-data-to-client');
require('./routes/clients/message-options'); // message-options
require('./routes/clients/authenticate-clients') // authenticate-clients
require('./routes/clients/trade-accounts'); // trade-accounts
// for admin routes
require('./routes/admin/get-clients-data');
require('./routes/admin/admin-options');
//
require('./routes/quotes/wss/ws-send-streaming'); // ws-send-streaming
require('./routes/quotes/wss/ws-send-datas-to-client'); // ws-send-datas-to-client

/*

//



//


setInterval(() => {
    const memoryUsage = process.memoryUsage();
    console.clear()
    console.log(`RSS: ${memoryUsage.rss / 1024 / 1024} MB`);   // Resident Set Size (memória total alocada)
    console.log(`Heap Total: ${memoryUsage.heapTotal / 1024 / 1024} MB`);  // Tamanho total do heap
    console.log(`Heap Used: ${memoryUsage.heapUsed / 1024 / 1024} MB`);    // Memória usada no heap
    console.log(`External: ${memoryUsage.external / 1024 / 1024} MB`);  // Memória externa (para objetos C++)
   
}, 1000);
*/
const PORT = process.env.PORT || 7075;
server.listen(PORT, '0.0.0.0', () => {
    console.log(`\n\tServidor rodando na porta ${PORT}, 8600, 9100`);
});