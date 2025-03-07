function GetMargins (order, account){
    const unity = parseFloat(order._volume) * 100000 // 100.000
    const tyPrice = parseFloat(order._orderOpenPrice) * parseFloat(order._volume);
    const _price = unity * tyPrice;
    const _margin = _price / parseFloat(account._average) * (0.20);
    return _margin;
}
function checkMargem(order, accounts){
    var _frrM = parseFloat(accounts._margin) !== parseFloat(accounts._balance) ? parseFloat(accounts._margin) : 0;
    var _margen = parseFloat(_frrM) + GetMargins(order, accounts);
    let isOn = _margen > parseFloat(accounts._balance) ? true : false;
    return isOn;        
}

//
function GroupCandlesByTimes (datas=[], interval){
    const grouped ={};
    var lastPrice = null;
    const intervalByMin = interval * 1000;
    datas.forEach(item => {
        //
        const startTime = new Date(Math.floor(item.time / intervalByMin) * intervalByMin);
        //
        if (!grouped[startTime]){
            grouped[startTime] = {
                symbol: item.s,
                time: startTime.getTime(),
                open: lastPrice ? lastPrice.close : item.open,
                high: item.high,
                low: item.low,
                close: item.close,
                volume: item.volume,
                rate: item.rate,
                pip: item.pip,
                rates: item.rate,
                type: item.type,
                name: item.n,
                fixed: item.f,
                cotes: item.c,
                speed: item.v
            }
        } else{
            grouped[startTime].high = Math.max(grouped[startTime].high, item.high);
            grouped[startTime].low = Math.min(grouped[startTime].low, item.low);
            grouped[startTime].volume = Math.max(grouped[startTime].volume, item.volume);
            grouped[startTime].close = item.close;
        }
        lastPrice = grouped[startTime]
    });
    
    return Object.values(grouped).filter(ls=> ls !== undefined);
}
//
function getTakeProfitSell({order, index, close}){
const unity = 100000;
const indexs = index[0];
const sizePosition = parseFloat(order._volume) * unity;
const pipValues = (indexs.pip / unity) * sizePosition; // 100.000 em
const _pips = (parseFloat(order._orderOpenPrice) - close) * 1000; // 1 pip = 1.00kz
const _profits = _pips * pipValues;
return isNaN(parseFloat(_profits)) !== true?parseFloat(_profits): 0;
}
//
function getTakeProfitBuy({order, index, close}){
const unity = 100000;
const indexs = index[0];
const sizePosition = parseFloat(order._volume) * unity;
const pipValues = (indexs.pip / unity) * sizePosition; // 100.000 em
const _pips = (close - parseFloat(order._orderOpenPrice)) * 1000; // 1 pip = 1.00kz
const _profits = _pips * pipValues
return isNaN(parseFloat(_profits)) !== true?parseFloat(_profits): 0;
}
//
function autoStocke (streamings,symbol, startPrice = 0){
    const candle = streamings;
    let lastPrice = null;
    let ps = parseFloat(0.00);
    setInterval(()=>{
    var assets = AssetLists.filter(ls => ls.s === symbol)[0]
    let price = candle.length > 0 ? candle[candle.length - 1].close : 0;
    let percents = ((price - startPrice) / startPrice) * 100;
    let color = !lastPrice || lastPrice === price ? "#1c75db" : price > lastPrice ? '#1c75db' : 'red';
    let icon = !lastPrice || lastPrice === price ? "bi-caret-up-fill" : price > lastPrice ? 'bi-caret-up-fill' : 'bi-caret-down-fill';
    let color3 = percents > 0 ? '#1c75db' : 'red';
    assets.i = icon;
    assets.c = color;
    assets.p = ps;
    assets.ch = percents;
    assets.c2 = color3
    //
    lastPrice = price;
    ps = lastPrice;
    }, candle[0].v);
    
}
// new params
function calculateSwaps({order}){
    var swaps = order._volume * 3000; // lote * rate / 365 days
    var comission =  Number(parseFloat(order._volume * 2.99).toFixed(2)); // lot * rate
    var times = getDatesForTrades(order._openTime, Date.now());
    let swap = times ? Number(parseFloat(swaps * times).toFixed(2))  : 0;
    return {comission, swap}
}
// new params
function getDatesForTrades(inicio, fim) {
    const dataInicio = new Date(inicio);
    const dataFim = new Date(fim);
    if (isNaN(dataInicio) || isNaN(dataFim)) {
      return false;
    }
    const diferencaMs = dataFim - dataInicio;
    const diferencaDias = diferencaMs / (1000 * 60 * 60 * 24);
    if (diferencaDias <= 0) {
      return false;
    }
    return diferencaDias;
}
//
module.exports = {
    GetMargins,
    checkMargem,
    GroupCandlesByTimes,
    autoStocke,
    getTakeProfitSell,
    getTakeProfitBuy,
    calculateSwaps
}