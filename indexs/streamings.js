const {IndexAutoTradings,} = require('../indexs/gerenerates');
const {findOne} = require('../private/create-indexs');
//
const {paresIndex} = require('../data/pares');
var IndexListeds = {};
const serieIndex = {};
var endDay = 1000 * 60 * 1;
var Streamings = {}
const AssetLists = [];
const Stocks = [
    {_type: 'pars', _datas: []},
    {_type: 'cripto', _datas: []},
    {_type: 'comms', _datas: []},
    //{_type: 'indices', _datas: []},
    {_type: 'ações', _datas: []},
];
paresIndex.forEach(ls =>{
    AssetLists.push(
        {
            n: ls._n, s: ls._symbol, p: '---', i:'bi-caret-down-fill', c:'gray', o: ls._p,
            path: ls.path, trade: false,trcolor: 'gray', src: ls.src,
            ch: '---', c2:'gray', fix: ls._f, low: 0, high: 0, isaut: '',
        }
    );
});
paresIndex.forEach(ls =>{
    var stock = Stocks.filter(res => res._type === ls._type)[0];
    if (!stock){return}
    stock._datas.push({_symbol: ls._symbol, _name: ls._n, src: ls.src,});
});

// get index for files
function getIndexs(){
    for (let x = 0; x < paresIndex.length; x++){
        const ls = paresIndex[x];
        IndexListeds[ls._symbol] = findOne(ls.path, ls._symbol);
    };
}

//
paresIndex.forEach(ls =>{
    if (IndexListeds[ls._symbol] !== undefined){
        serieIndex[ls._symbol] = IndexListeds[ls._symbol];
    }
});
//  startAutoStreamings
function startAutoStreamings(time_close) {
    paresIndex.forEach(ls =>{
        if (IndexListeds[ls._symbol]){
            var series = IndexListeds[ls._symbol];
            Streamings[ls._symbol] = IndexAutoTradings(series, series, time_close);
        }
    });
}
//
function getStocksAndStreamings(time_close) {
    AssetLists.map(ls => autoStocke(Streamings[ls.s].bars, ls.s, ls.o, time_close));
}
//
function autoStocke (streamings, symbol, startPrice = 0, time_close){
    let lastPrice = null;
    let ps = parseFloat(0.00);
    let coloP = null;
    let icoP = null;
    function run(){
        const candle = streamings;
        if(candle.length !== 0){
            var assets = AssetLists.filter(ls => ls.s === symbol)[0]
            let price = candle.length > 0 ? candle[candle.length - 1].close : 0;
            let percents = ((price - startPrice) / startPrice) * 100;
            let color = !lastPrice || lastPrice === price ? coloP : price > lastPrice ? '#1c75db' : 'red';
            let icon = !lastPrice || lastPrice === price ? icoP : price > lastPrice ? 'bi-caret-up-fill' : 'bi-caret-down-fill';
            let color3 = percents > 0 ? '#1c75db' : 'red';
            assets.i = icon;
            assets.c = color;
            assets.p = ps;
            coloP = color;
            icoP = icon;
            assets.ch = percents;
            assets.c2 = color3;
            //
            lastPrice = price;
            ps = lastPrice;
        }
    }
    var intervals = setInterval(()=>{ run() }, 500);
    setTimeout(()=>{
        //clearInterval(intervals);
    }, time_close);
}
//
function runningAll(){
    getIndexs();    // gettings all datas
    startAutoStreamings(endDay);    // startAutoStreamings
    getStocksAndStreamings(endDay);
}
//
setTimeout(()=>{ runningAll(); console.log('\n\tstreaming, started...') }, 2000)
//
module.exports = {Streamings, AssetLists, Stocks, IndexListeds, endDay}