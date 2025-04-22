const fs = require('fs');
const {create, updateOne, updateManySeries} = require('../private/create-indexs');
const {paresIndex} = require('../data/pares');
const checkTime = require('../routes/quotes/post/close-markets');
var day = 10;
var mounth = 3; // last 12 m
var startDate = Date.UTC(2025, mounth, day, 0, 0, 0, 0) ; // hora de início
var endDate = Date.now();
var swithTime = endDate - startDate;
var swithMin = swithTime / 60000;
var time = swithMin; // 31D
//
function InitIndex (ls){
    let p = {
        s: ls._symbol,
        n: ls._n,
        time: startDate,
        open: parseFloat( ls._p),
        high: parseFloat( ls._p),
        low: parseFloat( ls._p),
        close: parseFloat( ls._p),
        volume: 0,
        pip: ls._pip,
        value: parseFloat( ls._p),
        type: ls._type,
        r: ls._r,
        f: ls._f,
        c: ls._c,
        v: ls._v,
        path: ls.path,
    };
    var data = [p];
    for (let x = 0; x < time; x++){
        let br = data[data.length -1];
        for (let a = 0; a < 20; a ++){
            const r = Math.floor(Math.random() * (-2 - 2 + 1)) + 2;
            const r2 = Math.floor(Math.random() * (-3 - 3 + 1)) + 3;
            const rate = p.c === 0.02 ? r2 : r;
            var close = br.close + rate / 100;            
            br.high = Math.max(br.high, close);
            br.low = Math.min(br.low, close);
            br.close = close;
            br.volume = close;
        }
        br = {...br, 
            time: br.time += 60 * 1000,
            open: br.close,
            close: br.close, 
            high: br.close, 
            low: br.close,
            volume: 0
       }
       data.push(br);
    }
    create(p.path, p.s, data);
    const resut = data.slice(-1);
    data = [];
    return resut;
}
//  IndexAutoTradings
function IndexAutoTradings(candles,datas = [], time_close){
    let last = candles[candles.length - 1]
    let p = last;
    const bars = []
    var series = datas;
    const interval = 60; // 1M
    const saveInterval = 60 * 5; // 5M
    var start_time = new Date().getTime() + 1 * 1000;  // 5s
    let time = getInterval({timeout: interval, time:last.time});    // 1M
    let savedatatimes = getInterval({timeout: saveInterval, time: last.time});  // 5H
    let isclosed = false;
    // starting streamings...
    async function startStreamings(){
        const secongs = Math.floor(Math.random() * 3)
        const date = new Date().getTime();
        const r = (Math.floor(Math.random() * (-2 - 2 + 1)) + 2) / 100 ;
        const r2 = (Math.floor(Math.random() * (-2 - 2 + 1)) + 2) / 100;
        const r3 = (Math.floor(Math.random() * (-3 - 3 + 1)) + 3) / 100;
        const r4 = (Math.floor(Math.random() * (-4 - 4 + 1)) + 4) / 100;
        const rate = p.c === 0.04 ? r4 : p.c === 0.03 ? r3 : r;
        let br = series[series.length -1];
        //let endPip = 100;
        const close = br.close + rate;
        if(date < time){
            //  auto trades in 30s
            if(date >= start_time){
                p = {
                    ...p,
                    high: Math.max(p.high, p.close),
                    low: Math.min(p.low, p.close),
                    volume: Math.abs(p.close),
                    close: close,
                    value: close
                };
                br.high =  Math.max(br.high, br.close);
                br.low = Math.min(br.low, br.close);
                br.volume = Math.abs(p.close);
                br.close = close;
                start_time = new Date().getTime() + secongs * 1000;  // 5s
            }
            updateOne(br, false); // update file
            bars.push(p);
            if (bars.length > 5){bars.shift();}
            isclosed = true;
        }
        else if (date >= savedatatimes){
            if (!isclosed){
                isclosed = true;
                time = getInterval({timeout: interval, time: new Date().getTime()});
                savedatatimes = getInterval({timeout: saveInterval, time: new Date().getTime()});
                saved(); /* saving...*/
                return
            }
            // update db
            updateManySeries(p.path, p.s);
            savedatatimes = getInterval({timeout: saveInterval, time: savedatatimes});
        }
        else{
            if (!isclosed){
                isclosed = true;
                time = getInterval({timeout: interval, time: new Date().getTime()});
                savedatatimes = getInterval({timeout: saveInterval, time: new Date().getTime()});
                saved(); /* saving...*/
                return
            }
            saved(); /* saving...*/ 
        }
    }    
    setInterval(()=>{
        if (checkTime()){ return;} // fechar o mercado...
        //
        startStreamings();
    }, p.v);
    //
    function saved(){
        p = {
            ...p,
            open: p.close,
            time: time,
            high: p.close,
            low: p.close,
            volume: 0,
            close: p.close,
            value: p.close
        };
        time = getInterval({timeout: interval, time});
        series.push(p);
        bars.push(p);
        updateOne(p, true); // update file
        if (series.length > 5){series.shift();}
    }
    //
    function getInterval({timeout, time}){
        const intervalByMin = interval * 1000;
        const startTime = new Date(Math.floor(time / intervalByMin) * intervalByMin);
        const end = new Date(startTime).getTime() + (timeout * 1000);
        return new Date(end).getTime();
    }
    return {bars, series};
}
paresIndex.forEach(async (ls) =>{
    if(fs.existsSync(ls.path+ls._symbol+'.txt') !== true){
        InitIndex(ls);
        console.log('\n********');
    }else{ console.log('\n****... ****')}
});
//
module.exports = {
    IndexAutoTradings,
}