const {AssetLists, Streamings, Stocks} = require('../../../indexs/streamings');
function getStockStreaming(stock = []){
    const stockes = [];
    if (stock.length !== 0){
        stock.forEach(ls => {
            AssetLists.forEach(items => {
                if (items.s === ls.s){stockes.push(items)}
            });
        })
    }
    //console.log(stockes)
    return {stockes, Stocks, Streamings, AssetLists}
}

module.exports = getStockStreaming;