const {
findAllTradesAccounts,
findAllOrdersBy,
createTradeHistory,
updateTradeAccount,
createNewOrders,
removeOrderBy,
updateOrderBy,
} = require('../../../private/db-config-models');
const {getTakeProfitBuy, getTakeProfitSell,GetMargins, calculateSwaps} = require('../../../config/trade-options');
const checkTime = require('./../post/close-markets');
//
const IndexsDb = require('../../../private/create-indexs');
const {paresIndex} = require('../../../data/pares');
const {Streamings} = require('../../../indexs/streamings');
var startIntrval;
//
function createOrdesForUsers (wss, datas, order) {
const {login, password, userid} = datas
const accountsDb = findAllTradesAccounts();
const accounts = accountsDb.filter(ls => ls._login === parseInt(login) && ls._password === password)[0] || false;
const ordersDb = findAllOrdersBy(order._login);

// validate
if(!accounts){ return wss.send(JSON.stringify( {ev:'error', order: null} )); }
if(!ordersDb){
    var _allMargin = GetMargins(order, accounts);
    if (_allMargin > parseFloat(accounts._balance)){ return wss.send(JSON.stringify( {ev:'error', order: null} )); }
    createNewOrders(order);
    StreamingsTradesAccounts(wss, datas);
    if (accounts._accountIs === "Real"){ setTrades({order});}
    return wss.send(JSON.stringify( { ev:'sucess', order} ));
}
const checkMargem = checkAllMargenTrades(accounts, order, ordersDb);
if(!checkMargem){ return wss.send(JSON.stringify( {ev:'error', order: null} )); }
if (accounts._accountIs === "Real"){ setTrades({order});}
createNewOrders(order);
wss.send(JSON.stringify( { ev:'sucess', order} ));
return StreamingsTradesAccounts(wss, datas);
}
//
const StreamingsTradesAccounts = (wss, _datas) => {
//
const {login, password, userid} = _datas;
const accountsDb = findAllTradesAccounts();
const orders = findAllOrdersBy(parseInt(login));
const accounts = accountsDb.filter(ls => ls._login === parseInt(login) && ls._password === password)[0] || false;
//
var startIntrval2;
//
if (!accounts){return  wss.send(JSON.stringify({ ev:'users-datas', accounts: {}, orders: [], orderClosed: [] } ));}
//
if (orders.length > 0){
    startIntrval = setInterval(()=>{
        if (checkTime()){
            wss.send(JSON.stringify({ ev:'users-datas', accounts, orders: orders? orders : [], market: true } ));
           return;
        }
        //
        var newOrder = startOrdersStreamings(wss,orders, accounts, startIntrval, startIntrval2);
        var accounUpd = accountsStreamings(wss, orders, accounts, startIntrval, startIntrval2);
        return wss.send(JSON.stringify({ ev:'users-datas', accounts: accounUpd, orders: newOrder,  } ));
    }, 500);
    return
}
// fechar o mercado...
if (checkTime()){
     wss.send(JSON.stringify({ ev:'users-datas', accounts, orders: orders? orders : [], market: true } ));
    return;
} 
//
return wss.send(JSON.stringify({ ev:'users-datas', accounts, orders: orders? orders : [],  } ));

}
// startOrdersStreamings
function startOrdersStreamings(wss, orders = [], accounts, startIntrval, startIntrval2){
    for (let x = 0; x < orders.length; x++){
        const {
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
            var myorder = orders.filter(ls => ls._transId === _transId && ls._assetName === _assetName)[0];
            // start streamings
            if(streaming){
                const close = streaming.close;
                if (_isOn === 'on'){
                    let _stoplose = !isNaN(parseFloat(_stopLose)) ? parseFloat(_stopLose).toFixed(2) : '---';
                    let _takeprofit = !isNaN(parseFloat(_takeProfit))  ? parseFloat(_takeProfit).toFixed(2) : '---';
                    let _profitOns;
                    if (_orderType === 'buy' || _orderType === 'buy-limit'){
                        _profitOns = getTakeProfitBuy({order: orders[x], index: series, close});
                    }
                    if (_orderType === 'sell' || _orderType === 'sell-limit'){
                        _profitOns = getTakeProfitSell({order: orders[x], index: series, close});
                    }
                    var color = _profitOns < 0 ? 'red' : '#1c75db';
                    if(  _stoplose === parseFloat(close).toFixed(2) || _takeprofit === parseFloat(close).toFixed(2) ){
                        closeAutoOrders(wss, myorder, startIntrval, startIntrval2); // remove orders
                        clearInterval(startIntrval);
                        return
                    }
                    else{
                        myorder._profit = _profitOns;
                        myorder._price =  close;
                        myorder._tradeColor = color;
                    }
                }
                if (_isOn === 'off' && parseFloat(_orderOpenPrice).toFixed(2) ===  parseFloat(close).toFixed(2)){
                    myorder._isOn = 'on';
                    myorder._isOn = 'on';
                    updateOrderBy(myorder); // update orders
                    if (accounts._accountIs === "Real"){ setTrades({order: myorder}); }
                }else{  myorder._price = close;}
            }
        }
    }
    return orders;
}
// getting for accouts
function accountsStreamings(wss, orders = [], accounts, startIntrval, startIntrval2){
    var _profit = 0;
    var _margin = 0;
    var account = accounts;

    for (let x = 0; x < orders.length; x++){
        if(orders[x]._isOn === 'on'){
            _profit += orders[x]._profit;
            accounts._takeProfit = _profit;
            _margin += GetMargins(orders[x], accounts);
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
    account = {...account,
        _balanceProfit: _balanceProfit,
        _marginDisponible: freeMargin,
        _margin: margin,
        _marginLevel: marginLevel,
        _profit: _profit,
        _color: color,
    };
    // for closing all orders when balance was -14
    if (_balanceProfit <= 10){
        for (let x = 0; x < orders.length; x ++){
            closeAllAutoOrders(wss, startIntrval, startIntrval2);
        }
    }
    return account;
}
//
function updateOrder(wss, order){
    const upd = updateOrderBy(order);
    return wss.send(JSON.stringify({ ev:'updeted-order', orders: order } ));
}
//
function closeAutoOrders(wss, order = {}, startIntrval, startIntrval2){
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
    _commitions: parseFloat(accounts._commitions) + calculateSwaps({order}).comission,
    _swap: parseFloat(accounts._swap) + calculateSwaps({order}).swap,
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
//
function closeAllAutoOrders(wss, order = {}, startIntrval, startIntrval2){
    const accountsDb = findAllTradesAccounts();
    const accounts = accountsDb.filter(ls => ls._login === parseInt(order._login))[0] || false;
    if(!accounts){ return wss.send(JSON.stringify( {ev:'error', order: null} )); }
    var history = order;
    var accounst = accounts;
    //
    accounst = {...accounst,
        _balance: -14,
        _balanceProfit: -14,
        _margin: -14,
        _marginLevel: 0,
        _profit: 0,
        _color: 'red',
        _commitions: parseFloat(accounts._commitions) + calculateSwaps({order}).comission,
        _swap: parseFloat(accounts._swap) + calculateSwaps({order}).swap,
    }
    // create history
    history = {...history, 
        _closeTime: new Date().getTime(),
        _closePrice: order._isOn === 'off' ? '---' : order._price,
        _isOn: order._isOn === 'on' ? 'closed' : 'off',
        _is: 'trades',
        _profit: -14,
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
//
function removeOrders(wss, order){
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
    _commitions: parseFloat(accounts._commitions) + calculateSwaps({order}).comission,
    _swap: parseFloat(accounts._swap) + calculateSwaps({order}).swap,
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
wss.send(JSON.stringify({ ev:'closed-order', accounts: accounst, orders} ));
return;
}
//
function checkAllMargenTrades(account, newOrder, orders){
    var _profit = 0;
    var _allMargin = GetMargins(newOrder, account);
    for (let x = 0; x < orders.length; x++){
        _profit += orders[x]._profit;
        _allMargin += GetMargins(orders[x], account);
    }
    var res = _allMargin > parseFloat(account._balance) ? false : true;
    return res;
}
//
function setTrades ({order}){
    var time = 0;
    const _assetName = order._assetName;
    const items = paresIndex.filter(ls => ls._symbol === _assetName)[0]; 
    const datas = IndexsDb.findOne(items.path, _assetName);
    const _volume = order._volume * 100;
    var p = datas[0];
    const cotes =  0.001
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


module.exports = {
    createOrdesForUsers,
    updateOrder,
    removeOrders,
    setTrades,
    StreamingsTradesAccounts,
}