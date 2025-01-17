const {IndexListeds} = require('../indexs/gerenerates');
const { Streamings} = require('../indexs/streamings');
const {getTakeProfitBuy, getTakeProfitSell} = require('../config/trade-options');
const IndexsDb = require('../private/create-indexs');
const {paresIndex} = require('../data/pares');
const {
    getOneOrders,
    createOrderHistory
} = require('../models/querys');
//  StreamingsTrades

//
async function StreamingsTrades ({_client}) {
    const ordersDb = (await _client.query(`SELECT * FROM ino_markets_orders`)).rows || [];
    const table = 'ino_markets_orders';
    var userTable = 'ino_markets_trade_account';
    var startIntrval;
    // looping order
    for (let x = 0; x < ordersDb.length; x++){
        const {
            _login, 
            _assetname,
            _transid,
            _ison,
            _stoplose, 
            _takeprofit,
            _orderopenprice,
            _ordertype
        } = ordersDb[x];
        const items = paresIndex.filter(ls => ls._symbol === _assetname)[0]; 
        const series = IndexsDb.findOne(items.path, _assetname);
        const streamings = Streamings[_assetname];
        const streaming = streamings[streamings.length - 1];
        if(streaming){
            if (_ison === 'on'){
                let _stopLose = isNaN(parseFloat(_stoplose)) !== true ? parseFloat(_stoplose).toFixed(2) : '---';
                let _takeProfit = isNaN(parseFloat(_takeprofit)) !== true ? parseFloat(_takeprofit).toFixed(2) : '---';
                let _profitOns;
                if (_ordertype === 'buy' || _ordertype === 'buy-limit'){
                    _profitOns = getTakeProfitBuy({order: ordersDb[x], index: series, close: streaming.close});
                }
                if (_ordertype === 'sell' || _ordertype === 'sell-limit'){
                    _profitOns = getTakeProfitSell({order: ordersDb[x], index: series, close: streaming.close});
                }
                var color = _profitOns < 0 ? 'red' : '#1c75db';
                if ( _stopLose === parseFloat(streaming.close).toFixed(2) || _takeProfit === parseFloat(streaming.close).toFixed(2) ){
                    const historyDatas = (await getOneOrders({_client, _login, _symbol: _assetname})).order;
                    const account = (await _client.query(`SELECT * FROM ino_markets_trade_account WHERE _login='${_login}'`)).rows
                    const rest_balance = parseFloat(account[0]._balance) + parseFloat(_profitOns);
                    historyDatas[0]._isOn = 'closed';
                    historyDatas[0]._closeTime = new Date().getTime();
                    historyDatas[0]._closePrice = streaming.close;
                    historyDatas[0]._tradeColor = color;
                    historyDatas[0]._profit = _profitOns;
                    await _client.query(`UPDATE ${userTable} SET _balance='${rest_balance}', _balanceProfit='${rest_balance}',
                        _marginDisponible='${rest_balance}', _margin='${rest_balance}', _takeProfit='0' WHERE _login='${_login}'
                    `);
                    createOrderHistory({_client, orders: historyDatas[0]});
                    await _client.query(`DELETE FROM ino_markets_orders WHERE _transid='${_transid}'`);
                }else{
                    await _client.query(`UPDATE ${table} SET _profit='${_profitOns}',
                        _price='${streaming.close}', _tradecolor='${color}' WHERE _transid='${_transid}'
                    `);
                }
            }
            if (_ison === 'off' && parseFloat(_orderopenprice).toFixed(2) ===  parseFloat(streaming.close).toFixed(2)){
                await _client.query(`UPDATE ${table} SET _ison='on' WHERE _transid='${_transid}'`);
                setTrades({order: ordersDb[x]})
            }else{
                await _client.query(`UPDATE ${table} SET _price='${streaming.close}' WHERE _transid='${_transid}'`);
            }
        }
  
    }   
}
function setTrades ({order}){
    var time = 0;
    const _assetName = order._assetName;
    const items = paresIndex.filter(ls => ls._symbol === _assetName)[0]; 
    const datas = IndexsDb.findOne(items.path, _assetName);
    const streaming = Streamings[_assetName];

    if (order._orderType === 'buy' || order._orderType === 'buy-limit'){
        var interval = setInterval(()=>{
            const _volume = order._volume * 10;
            var p = datas[0];
            const cotes =  0.002
            if (time < _volume){
                p = {...p, close: p.close + cotes}
                streaming.push(p);
                IndexsDb.updateOne(p, false);
                time += 1;
            }else{
                clearInterval(interval);
                time = 0;
            }
        }, items._v);
    }
    if (order._orderType === 'sell' || order._orderType === 'sell-limit'){
        var interval = setInterval(()=>{
            const _volume = order._volume * 10;
            var p = datas[0];
            const cotes = 0.002;
            if (time < _volume){
                p = {...p, close: p.close - cotes}
                streaming.push(p);
                IndexsDb.updateOne(p, false);
                time += 1;
            }else{
                clearInterval(interval);
                time = 0;
            }
        }, items._v);
    }
}
module.exports = {
    StreamingsTrades,
}