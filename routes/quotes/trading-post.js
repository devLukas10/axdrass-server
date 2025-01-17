const {App, wss2} = require('../../config/express.config');
const {getTakeProfitBuy, getTakeProfitSell} = require('../../config/trade-options');
const url = require('url');
const IndexsDb = require('../../private/create-indexs');
const accountsDb = require('../../private/db-config-models');
const {paresIndex} = require('../../data/pares');
const {
    GroupCandlesByTimes,
    GetMargins,
    checkMargem,
} = require('../../config/trade-options');
//
const messageOptions = require('../clients/message-options');
//
const {
createTradeAccounts,
getDepostHistory,
getOneTradeAccounts,
getAllOrders,
updateOrder,
createOrderHistory,
} = require('../../models/querys');
const {AssetLists, Streamings, Stocks} = require('../../indexs/streamings');
//
/*
const initPostRouts = ({_client}) => {
createTradeAccounts({_client, datas: null});
createOrderHistory({_client, orders: null});
//
App.get('/',(req, res)=> res.send('SERVER IS RUNNING...'))
App.post('/api/v3/klines', async (req, res)=>{
    const {symbol, interval, limit} = req.body;
    const {_symbol, path} = paresIndex.filter(ls=> ls._symbol === symbol)[0];
    try{
        const series = IndexsDb.findAll(path,  _symbol);
        const ktlines = GroupCandlesByTimes(series, interval);
        res.json(ktlines.slice(-limit));
    }catch (err){console.log('cannot get candles err: ', err)}
});
// ================ create and update orders ======================
// get all orders
App.post('/api/v3/ino-markets/getall/orders', async (req, res) => {
    const {_login, _password} = req.body;
    const items = await getOneTradeAccounts({_client, _login: parseInt(_login), _password});
    const order = await getAllOrders({_client, _login: parseInt(_login)});
    res.json({accounts: items, order});
});
// get one order
App.post('/api/v3/ino-markets/render/orders', async (req, res) => {
    const {_login} = req.body;
    const  orders = accountsDb.getAllOrders(_login);
    res.json(orders);
});
//  Updates order
App.post('/api/v3/ino-markets/update/orders', async (req, res) => {
    const {orders} = req.body;
    updateOrder({_client, orders});
    res.json(orders)
});
//

// websockets
wss2.on('connection', (wss, req)=> {
    //console.log('new user connected... port: 8100');
    const params = url.parse(req.url, true).query //
    const {login, password, userid} = params;
    StreamingsTrades(login);
    
    function StreamingsTrades (login) {
        const orders = accountsDb.getAllOrders(login);
        const account = accountsDb.getOneTrade(userid, login);
        const messagesdb = accountsDb.findMessagesById(userid);
        var datasOrders = orders || [];
        var orderCloseded = [];
        const accounts = account;
        var orderClosed;
        var startIntrval;
        var startIntrval2;
        var startIntrval3;
        // looping order
        if (datasOrders.length !== 0){
            function startOrdersStreamings(){
                for (let x = 0; x < datasOrders.length; x++){
                    const {
                        _login,
                        _userId,
                        _assetName,
                        _transId,
                        _isOn,
                        _stopLose, 
                        _takeProfit,
                        _orderOpenPrice,
                        _orderType
                    } = orders[x];
                    const items = paresIndex.filter(ls => ls._symbol === _assetName)[0]; //
                    if(items){
                        const series = IndexsDb.findOne(items.path, _assetName);
                        const streamings = Streamings[_assetName].bars;
                        const streaming = streamings[streamings.length - 1];
                        const close = streaming.close;
                        const myorder = datasOrders.filter(ls => ls._transId === _transId && ls._assetName === _assetName)[0];
                        // start streamings
                        if(streaming){
                            if (_isOn === 'on'){
                                let _stoplose = isNaN(parseFloat(_stopLose)) !== true ? parseFloat(_stopLose).toFixed(2) : '---';
                                let _takeprofit = isNaN(parseFloat(_takeProfit)) !== true ? parseFloat(_takeProfit).toFixed(2) : '---';
                                let _profitOns;
                                if (_orderType === 'buy' || _orderType === 'buy-limit'){
                                    _profitOns = getTakeProfitBuy({order: orders[x], index: series, close});
                                }
                                if (_orderType === 'sell' || _orderType === 'sell-limit'){
                                    _profitOns = getTakeProfitSell({order: orders[x], index: series, close});
                                    
                                }
                                var color = _profitOns < 0 ? 'red' : '#1c75db';
                                if(  _stoplose === parseFloat(close).toFixed(2) || _takeprofit === parseFloat(close).toFixed(2) ){
                                    closeOrders(myorder)
                                }
                                else if(myorder._price){
                                    
                                    myorder._profit = _profitOns;
                                    myorder._price =  close;
                                    myorder._tradeColor = color;
                                }
                            }
                            if (_isOn === 'off' && parseFloat(_orderOpenPrice).toFixed(2) ===  parseFloat(close).toFixed(2)){
                                const myOrder = datasOrders.filter(ls => ls._transId === _transId && ls._assetName === _assetName)[0];
                                myorder._isOn = 'on';
                                myOrder._isOn = 'on';
                                accountsDb.updateOneOrder(myOrder); // update orders
                                if (accounts._accountIs === "Real"){ setTrades({order: myorder}); }
                                
                            }else{  myorder._price = close;}
                        }
                    }
                }
            }
            // getting for accouts
            function accountsStreamings(){
                var _profit = 0;
                var _margin = 0;
                for (let x = 0; x < datasOrders.length; x++){
                    if(datasOrders[x]._isOn === 'on'){
                        _profit += datasOrders[x]._profit;
                        accounts._takeProfit = _profit;
                        _margin += GetMargins(datasOrders[x], accounts);
                    }
                }
                // update accounts
                var color = _profit > 0 ? '#1c75db' : 'red';
                var _balanceProfit = parseFloat(account._balance) + parseFloat(_profit); // capital liquido
                var freeMargin =  _balanceProfit - _margin; // margem livre
                var _marginLevel = freeMargin / _margin * 100;    // nivel de margen
                var margin = _margin !== 0 ? parseFloat(_margin): parseFloat(account._balance);
                var marginLevel = isNaN(_marginLevel) !== true ? parseFloat(_marginLevel) : 0;
                //
                accounts._balanceProfit = _balanceProfit;
                accounts._marginDisponible = freeMargin;
                accounts._margin = margin;
                accounts._marginLevel = marginLevel;
                accounts._profit = _profit;
                accounts._color = color;
                if (_balanceProfit <= 10){
                    for (let x = 0; x < datasOrders.length; x ++){
                        removeOrderAll({order: datasOrders[x]});
                        const accounts = accountsDb.getOneTrade(userid, login);
                        datasOrders = [];
                        wss.send(JSON.stringify({ ev:'users-datas', accounts, orders: [], history: {}, messagesdb }));
                        clearInterval(startIntrval);
                        clearInterval(startIntrval2);
                    }
                }
            }
            startIntrval = setInterval(()=>{
                startOrdersStreamings();
            }, 300);
            startIntrval2 = setInterval(()=>{
                accountsStreamings();
                wss.send(JSON.stringify({ ev:'users-datas', accounts, orders: datasOrders, orderClosed } ));
            }, 300);
            clearInterval(startIntrval3);
        }else{
            clearInterval(startIntrval);
            clearInterval(startIntrval2);
            startIntrval3 = setInterval(()=>{
                let messagesdbs = accountsDb.findMessagesById(userid);
                wss.send(JSON.stringify({ ev:'users-datas', accounts, orders: datasOrders, orderClosed,
                    messagesdb: messagesdbs
                } ));
            }, 500);
        }
        //
        function closeOrders(data = {}){
            let res = orderCloseded.filter(ls => ls._transId === data._transId)[0];
            if(!res){ 
                orderCloseded.push(data);
                const {_login, _userId, _profit, _transId, _price} = data;
                // update datas
                const orders_files = "orders_"+ _login; // order file
                const order_files = "historys_"+ _login; // order file
                const ordersUpd = accountsDb.getAllOrders(_login); // all order accounst
                const deleted = ordersUpd.filter(ls => ls._transId !== _transId); // updated order listed;
                const history = data;
                const color = _profit < 0 ? 'red' : '#1c75db';
                // update accounts
                const _balance = parseFloat(accounts._balance) + parseFloat(_profit); // updated balance accounts
                accounts._balance = _balance;   // updated balance accounts
                accounts._balanceProfit = _balance; // updated balance accounts
                accounts._marginDisponible = 0;
                accounts._margin = _balance;
                accounts._marginLevel = 0;
                accounts._profit = 0;
                accounts._color = color;
                // update history trades
                history._isOn = 'closed';
                history._closeTime = new Date().getTime();
                history._closePrice = _price;
                // remove and save new data
                accountsDb.removeItems(orders_files, deleted);
                accountsDb.createUserAccounts(order_files, history);
                accountsDb.accountUpdate(_userId, accounts);
                //  create new datas or trade and update...
                orderClosed = history;
                wss.send(JSON.stringify({ ev:'order-closed', accounts: accounts, orders: deleted, history, messagesdb } ));
                // clear interval
                if (deleted.length === 0){
                    clearInterval(startIntrval);
                    clearInterval(startIntrval2);
                    orderCloseded = [];
                    wss.send(JSON.stringify({ ev:'order-closed', accounts, orders: deleted, history, messagesdb } ));
                }else{
                    wss.send(JSON.stringify({ ev:'order-closed', accounts, orders: deleted, history, messagesdb } ));
                }
            }
        }
    }
    
});

//
function checkAllMargenTrades(login, userid, newOrder){
    const orders = accountsDb.getAllOrders(login);
    const account = accountsDb.getOneTrade(userid, login);
    var _profit = 0;
    var _allMargin = GetMargins(newOrder, account);
    for (let x = 0; x < orders.length; x++){
        _profit += orders[x]._profit;
        _allMargin += GetMargins(orders[x], account);
    }
    var res = _allMargin > parseFloat(account._balance) ? true : false;
    return res;
}

function setTrades ({order}){
    var time = 0;
    const _assetName = order._assetName;
    const items = paresIndex.filter(ls => ls._symbol === _assetName)[0]; 
    const datas = IndexsDb.findOne(items.path, _assetName);
    const _volume = order._volume * 100;
    var p = datas[0];
    const cotes =  0.002
    if (order._orderType === 'buy' || order._orderType === 'buy-limit'){
        var interval = setInterval(()=>{
            if (time < _volume){
                p = {...p, close: p.close + cotes}
                // 
                Streamings[_assetName].bars.push(p);
                Streamings[_assetName].series.push(p);
                IndexsDb.updateOne(p, false);
                time += 1;
            }else{
                clearInterval(interval);
                time = 0;
            }
        }, 500);
    }
    if (order._orderType === 'sell' || order._orderType === 'sell-limit'){
        var interval = setInterval(()=>{
            if (time < _volume){
                p = {...p, close: p.close - cotes}
                Streamings[_assetName].bars.push(p);
                Streamings[_assetName].series.push(p);
                IndexsDb.updateOne(p, false);
                time += 1;
            }else{
                clearInterval(interval);
                time = 0;
            }
        }, 500);
    }
}
//

//~
function removeOrder({order, profits}){
    const orders_files = "orders_"+ order._login; // order file
    const order_files = "historys_"+ order._login; // order file
    const orders = accountsDb.getAllOrders(order._login); // all order accounst
    const accounts = accountsDb.getOneTrade(order._userId, order._login); // get account trade...
    const deleted = orders.filter(ls => ls._transId !== order._transId); // updated order listed;
    const history = order;
    //
    const autos_profits = parseFloat(accounts._balance) + parseFloat(profits) //
    const _balance = parseFloat(accounts._balance) + parseFloat(order._profit); // updated balance accounts
    accounts._balance = profits === null ? _balance : autos_profits;   // updated balance accounts
    accounts._balanceProfit = _balance; // updated balance accounts
    accounts._marginDisponible = 0;
    accounts._margin = _balance;
    accounts._marginLevel = 0;
    accounts._profit = 0;
    accounts._color = order._tradeColor;
    //
    if(history._isOn === 'off'){history._isOn = 'off'}
    else{history._isOn = 'closed';}
    history._closeTime = new Date().getTime();
    history._closePrice = order._price;
    //
    accountsDb.removeItems(orders_files, deleted);
    accountsDb.createUserAccounts(order_files, history);
    var res = accountsDb.accountUpdate(order._userId, accounts);
    return {accounts, order: deleted, res}
}
//
function removeOrderAll({order}){
    const orders_files = "orders_"+ order._login; // order file
    const order_files = "historys_"+ order._login; // order file
    const orders = accountsDb.getAllOrders(order._login); // all order accounst
    const accounts = accountsDb.getOneTrade(order._userId, order._login); // get account trade...
    const deleted = orders.filter(ls => ls._transId !== order._transId); // updated order listed;
    const history = order;
    //
    const _balance = -14; // updated balance accounts
    accounts._balance = _balance;   // updated balance accounts
    accounts._balanceProfit = _balance; // updated balance accounts
    accounts._marginDisponible = 0;
    accounts._margin = _balance;
    accounts._marginLevel = 0;
    accounts._profit = 0;
    accounts._color = order._tradeColor;
    //
    history._isOn = 'closed';
    history._closeTime = new Date().getTime();
    history._closePrice = order._price;
    //
    accountsDb.removeItems(orders_files, deleted);
    accountsDb.createUserAccounts(order_files, history);
    var res = accountsDb.accountUpdate(order._userId, accounts);
    return {accounts, order: deleted, res}
}  
}
async function setAllHistory({_client, orders}){
    const historyDatas = orders;
    if (historyDatas._isOn === "off"){historyDatas._isOn = "cancelado"}
    else{historyDatas._isOn = 'closed'}
    historyDatas._closePrice = historyDatas._price;
    historyDatas._closeTime = new Date().getTime();
    createOrderHistory({_client, orders: historyDatas});
}
    
function closeAutoOrders(order = {}, startIntrval, startIntrval2){
const accountsDb = findAllTradesAccounts();
const accounts = accountsDb.filter(ls => ls._login === parseInt(order._login))[0] || false;
if(!accounts){ return wss.send(JSON.stringify( {ev:'error', order: null} )); }
var history = order;
var accounst = accounts;
//
accounst = {...accounst,
    _balance: parseFloat(accounts._balance) + parseFloat(order._profit),
    _balanceProfit: parseFloat(accounts._balance) + parseFloat(order._profit),
    _margin: parseFloat(accounts._balance) + parseFloat(order._profit),
    _marginLevel: 0,
    _profit: 0,
    _color: 'red',
}
// create history
history = {...history, 
    _closeTime: new Date().getTime(),
    _closePrice: order._isOn === 'off' ? '---' : order._price,
    _isOn: order._isOn === 'on' ? 'closed' : 'off',
    _is: 'trades',
}
//
updateTradeAccount(accounst);
const orders = removeOrderBy(order);
createTradeHistory(history);
// send orders
wss.send(JSON.stringify({ ev:'order-closed', accounts: accounst, orders: orders, history } ));
if (orders.length === 0){
    clearInterval(startIntrval);
    clearInterval(startIntrval2);
    return wss.send(JSON.stringify({ ev:'order-closed', accounts, orders: [], history } ));
}
//
return wss.send(JSON.stringify({ ev:'order-closed', accounts, orders: orders, history } ));
}
*/
//