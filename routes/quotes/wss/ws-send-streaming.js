const {wss3} = require('../../../config/express.config');
const url = require('url');
const {findAll} = require('../../../private/create-indexs');
const {paresIndex} = require('../../../data/pares');
const {GroupCandlesByTimes} = require('../../../config/trade-options');
const {Streamings, endDay} = require('../../../indexs/streamings');
const checkTime = require('../post/close-markets');
// =======================================
wss3.on('connection', async (ws, req)=>{
    const params = url.parse(req.url, true).query //
    const interval = params.interval || 60*60;
    const {symbol} = params;
    const item = paresIndex.filter(ls => ls._symbol === symbol)[0];
    if (item) {
        //if (checkTime()){ return;} // fechar o mercado...
        //
        const indexs = findAll(item.path, item._symbol);
        const serie_datas = GroupCandlesByTimes(indexs.slice(-200), interval);
        const klines = GroupCandlesByTimes(indexs.slice(-200), interval);
        const streaming = Streamings[symbol].bars;
        setTimeout(()=>{
            //if (checkTime()){ return;} // fechar o mercado...
            //
            IndexStreamings(streaming, klines, interval, item._v, serie_datas);
        }, 300);
    }  
    //
    function IndexStreamings(datas=[],series = [], interval = 60, rates=1000, serie_datas){
        //
        if (!datas[datas.length - 1]){return}
        let lastPrice = series[series.length - 1];
        let time = getInterval({timeout: interval, time:lastPrice.time});
        let p = {
            n: datas[datas.length - 1].n,
            s: datas[datas.length - 1].s,
            time: lastPrice.time,
            open: lastPrice.open,
            close: lastPrice.close,
            high: lastPrice.high,
            low: lastPrice.low,
            volume: lastPrice.volume,
            fixed: lastPrice.f,
            cotes: lastPrice.c,
            is: lastPrice.is,
        };
        var intervalSr;
        if (intervalSr){ clearInterval(intervalSr); }
        intervalSr = setInterval(()=>{
            
            if (checkTime()){ return;} // fechar o mercado...
            //
            let newPrice = datas[datas.length - 1];
            const date = new Date().getTime();
            if(date < time){
                p = {
                    ...p,
                    close: newPrice.close,
                    high: Math.max(p.high, p.close),
                    low: Math.min(p.low, p.close),
                    volume: p.volume,
                    is: false,
                    fixed: lastPrice.f,
                    cotes: lastPrice.c,
                }
            }else{
                time = getInterval({timeout: interval, time});
                p = {
                    ...p,
                    time: date,
                    open: p.close,
                    close: p.close,
                    high: p.close,
                    low: p.close,
                    volume: 0,
                    is: true,
                    fixed: lastPrice.f,
                    cotes: lastPrice.c,
                }
            }
            ws.send(JSON.stringify({sms: 'streaming', datas: p, series: serie_datas}));
        }, 200);
        //
        //setTimeout(()=>{clearInterval(intervalSr)}, endDay);
        //
        function getInterval({timeout, time}){
            const intervalByMin = interval * 1000;
            const startTime = new Date(Math.floor(time / intervalByMin) * intervalByMin);
            const end = new Date(startTime).getTime() + (timeout * 1000);
            return new Date(end).getTime();
        }
    }
});
