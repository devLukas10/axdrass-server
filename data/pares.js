const paresIndex =[
// =========================================================================== cripto ================================================================================================================
/*{ "_symbol": "BTC", "_n": "Bitcoin", "_p": 80000.50, "_type": "cripto", "_r": 0.01, "_v": 850, "_pip": 0.1, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/cripto/', src:'/stock-icons/btc.png' },
{ "_symbol": "ETH", "_n": "Ethereum", "_p": 2600.75, "_type": "cripto", "_r": 0.01, "_v": 800, "_pip": 0.1, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/cripto/', src:'/stock-icons/eth.png' },
{ "_symbol": "LTC", "_n": "Litecoin", "_p": 150.20, "_type": "cripto", "_r": 0.01, "_v": 800, "_pip": 0.1, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/cripto/', src:'/stock-icons/ltc.png' },
{ "_symbol": "BNB", "_n": "Binace", "_p": 550.52, "_type": "cripto", "_r": 0.001, "_v": 800, "_pip": 0.1, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/cripto/', src:'/stock-icons/bnb.png' },
//{ "_symbol": "TRX", "_n": "Tron", "_p": 0.70, "_type": "cripto", "_r": 0.001, "_v": 800, "_pip": 0.001, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/cripto/', src:'/stock-icons/trx.png' },
//{"_symbol": "DOGE", "_n": "Doge coin", "_p": 0.20, "_type": "cripto", "_r": 0.001, "_v": 800, "_pip": 0.001, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/cripto/', src:'/stock-icons/doge.png' },
//{ "_symbol": "AVAX", "_n": "Avalanche", "_p": 18.00, "_type": "cripto", "_r": 0.005, "_v": 800, "_pip": 0.001, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/cripto/', src:'/stock-icons/avx.png' },
*/
// ===================================================================== comms ======================================================================================================================
{ "_symbol": "GOLD", "_n": "Gold", "_p": 3000.75, "_type": "comms", "_r": 0.10, "_v": 500, "_pip": 1.9, "_f": 2, "_c": 0.03, "_t": new Date().getTime(), path: './private/stokes/comms/', src:'/stock-icons/gold.png' },
{ "_symbol": "VOLATINDEX", "_n": "Gold", "_p": 1000.75, "_type": "comms", "_r": 0.10, "_v": 400, "_pip": 1, "_f": 2, "_c": 0.4, "_t": new Date().getTime(), path: './private/stokes/comms/', src:'/stock-icons/gold.png' },
{ "_symbol": "SILVER", "_n": "Silver", "_p": 1551.50, "_type": "comms", "_r": 0.10, "_v": 800, "_pip":0.3, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/comms/', src:'/stock-icons/silver.png' },
{ "_symbol": "PLATINUM", "_n": "Platinum", "_p": 114.20, "_type": "comms", "_r": 0.01, "_v": 800, "_pip":0.3, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/comms/', src:'/stock-icons/platinum.png' },
{ "_symbol": "OIL", "_n": "Oil", "_p": 380.00, "_type": "comms", "_r": 0.01, "_v": 800, "_pip":0.3, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/comms/', src:'/stock-icons/oil.png' },

// ===================================================================== Pares ======================================================================================================================
{ "_symbol": "EURUSD", "_n": "EURO/USD", "_p": 175.21, "_type": "pars", "_r": 0.01, "_v": 700, "_pip":0.1, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/pars/', src:'/stock-icons/brent.png' },
{ "_symbol": "GBPUSD", "_n": "GBP/USD", "_p":  108.91, "_type": "pars", "_r": 0.01, "_v": 700, "_pip":0.1, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/pars/', src:'/stock-icons/brent.png' },
{ "_symbol": "USDJPY", "_n": "USD/JPY", "_p":  115.21, "_type": "pars", "_r": 0.01, "_v": 700, "_pip":0.1, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/pars/', src:'/stock-icons/brent.png' },
{ "_symbol": "USDTRY", "_n": "USD/TRY", "_p": 135.10, "_type": "pars", "_r": 0.01, "_v": 700, "_pip":0.1, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/pars/', src:'/stock-icons/brent.png' },
{ "_symbol": "USDCAD", "_n": "USD/CAD", "_p": 180.50, "_type": "pars", "_r": 0.01, "_v": 700, "_pip":0.1, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/pars/', src:'/stock-icons/brent.png' },
{ "_symbol": "GBPJPY", "_n": "GBP/JPY", "_p": 156.20, "_type": "pars", "_r": 0.01, "_v": 700, "_pip":0.1, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/pars/', src:'/stock-icons/brent.png' },
{ "_symbol": "AUDJPY", "_n": "AUD/JPY", "_p": 189.21, "_type": "pars", "_r": 0.01, "_v": 700, "_pip":0.1, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/pars/', src:'/stock-icons/brent.png' },
{ "_symbol": "AUDUSD", "_n": "AUD/USD", "_p": 136.54, "_type": "pars", "_r": 0.01, "_v": 700, "_pip":0.1, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/pars/', src:'/stock-icons/brent.png' },
{ "_symbol": "USDBRL", "_n": "USD/BRL", "_p": 145.40, "_type": "pars", "_r": 0.01, "_v": 700, "_pip":0.1, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/pars/', src:'/stock-icons/brent.png' },
{ "_symbol": "GBPCHF", "_n": "GBP/CHF", "_p": 158.21, "_type": "pars", "_r": 0.01, "_v": 700, "_pip":0.1, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/pars/', src:'/stock-icons/brent.png' },
{ "_symbol": "USDCHF", "_n": "USD/CHD", "_p": 125.25, "_type": "pars", "_r": 0.01, "_v": 700, "_pip":0.1, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/pars/', src:'/stock-icons/brent.png' },

// =============================================================================== ações ============================================================================================================
{ "_symbol": "SNGLm", "_n": "Sonangol", "_p": 450.00, "_type": "ações", "_r": 0.01, "_v": 800, "_pip":0.1, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/acoes/', src:'/stock-icons/sonagol.png' },
{ "_symbol": "UTELm", "_n": "Unitel", "_p": 230.00, "_type": "ações", "_r": 0.01, "_v": 800, "_pip":0.1, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/acoes/', src:'/stock-icons/unitel.png' },
{ "_symbol": "MVCm", "_n": "Movicel", "_p": 150.00, "_type": "ações", "_r": 0.01, "_v": 800, "_pip":0.1, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/acoes/', src:'/stock-icons/movicel.png' },
{ "_symbol": "OMTm", "_n": "Omatapalo", "_p": 230.05, "_type": "ações", "_r": 0.01, "_v": 800, "_pip":0.1, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/acoes/', src:'/stock-icons/omatapolo.png' },


]

module.exports = {
  paresIndex,
}