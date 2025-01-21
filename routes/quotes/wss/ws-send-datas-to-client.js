const {App, wss2} = require('../../../config/express.config');
const url = require('url');
const getStockStreaming = require('../scripts/get-stock-streaming'); // getStockStreaming
const {
createOrdesForUsers,
updateOrder,
removeOrders,
StreamingsTradesAccounts,
} = require('../scripts/orders-for-users');
const checkTime = require('../post/close-markets');

wss2.on('connection', (wss, req) => {
    const params = url.parse(req.url, true).query //
    
    //
    StreamingsTradesAccounts(wss, params);
    //
    wss.onmessage = (event) => {
        const result = JSON.parse(event.data);
        if (result.ev === 'stock'){
            const stocks = result.stocks;
            if (checkTime()){ return;} // fechar o mercado...
            const strs = getStockStreaming(stocks);
            setInterval(()=>{wss.send(JSON.stringify({ev: 'stock', stocks: strs, datas: []})) }, 500);
            return
        }
        if(result.ev === "create-order"){
            const { order } = result;
            if (checkTime()){ return;} // fechar o mercado...
            createOrdesForUsers(wss, params ,order);
            return
        }
        if (result.ev === "update-order"){
            const { order } = result;
            if (checkTime()){ return;} // fechar o mercado...
            updateOrder(wss, order);
            return
        }
        if(result.ev === 'close-remove-order'){
            const { order } = result;
            if (checkTime()){ return;} // fechar o mercado...
            removeOrders(wss, order)
            return
        }
    }
    //




});