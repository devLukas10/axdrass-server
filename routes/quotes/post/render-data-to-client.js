const {App} = require('../../../config/express.config');
const {GroupCandlesByTimes,} = require('../../../config/trade-options');
const IndexsDb = require('../../../private/create-indexs');
const {paresIndex} = require('../../../data/pares');
const checkTime = require('./close-markets');

// get candles
App.post('/api/v3/klines', async (req, res)=>{
    const {symbol, interval, limit} = req.body;
    if(!symbol){return res.json([])}
    const data = paresIndex.filter(ls=> ls._symbol === symbol)[0] || false;
    if (!data){return res.json([])}
    const {_symbol, path} = data;
    try{
        if (checkTime()){ return;} // fechar o mercado...
        const series = IndexsDb.findAll(path,  _symbol);
        const ktlines = GroupCandlesByTimes(series, interval);
        res.json(ktlines.slice(-limit));
        return
    }catch (err){console.log('cannot get candles err: ', err)}
});