const {App, wss2} = require('../../../config/express.config');
const url = require('url');
const getStockStreaming = require('../scripts/get-stock-streaming'); // getStockStreaming
const {
createOrdesForUsers,
updateOrder,
removeOrders,
StreamingsTradesAccounts,
} = require('../scripts/orders-for-users');


wss2.on('connection', (wss, req) => {
    const params = url.parse(req.url, true).query //
    const {login, password, userid} = params;
    //
    StreamingsTradesAccounts(wss, params);
    //
    wss.onmessage = (event) => {
        const result = JSON.parse(event.data);
        if (result.ev === 'stock'){
            const stocks = result.stocks;
            const strs = getStockStreaming(stocks);
            setInterval(()=>{wss.send(JSON.stringify({ev: 'stock', stocks: strs, datas: []})) }, 500);
            return
        }
        if(result.ev === "create-order"){
            const { order } = result;
            createOrdesForUsers(wss, params ,order);
            return
        }
        if (result.ev === "update-order"){
            const { order } = result;
            updateOrder(wss, order);
            return
        }
        if(result.ev === 'close-remove-order'){
            const { order } = result;
            removeOrders(wss, order)
            return
        }
    }
    //




});