const paresIndex =[
// =========================================================================== cripto ================================================================================================================
 
{ "_symbol": "BTCUSD", "_n": "Bitcoin vs Dólar", "_p": 100000.50, "_type": "cripto-otc", "_r": 0.01, "_v": 850, "_pip": 0.5, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/cripto/'},
  { "_symbol": "ETHUSD", "_n": "Ethereum vs Dólar", "_p": 2000.75, "_type": "cripto-otc", "_r": 0.01, "_v": 900, "_pip": 0.01, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/cripto/'},
  { "_symbol": "LTCUSD", "_n": "Litecoin vs Dólar", "_p": 150.20, "_type": "cripto-otc", "_r": 0.01, "_v": 900, "_pip": 0.001, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/cripto/'},
  { "_symbol": "BNBUSD", "_n": "Binace vs Dólar", "_p": 600.52, "_type": "cripto-otc", "_r": 0.001, "_v": 900, "_pip": 0.001, "_f": 4, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/cripto/'},
  { "_symbol": "TRXUSD", "_n": "Trx vs Dólar", "_p": 0.70, "_type": "cripto-otc", "_r": 0.001, "_v": 900, "_pip": 0.001, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/cripto/'},
  /* { "_symbol": "XRPUSD", "_n": "Ripple vs Dólar", "_p": 0.50, "_type": "cripto-otc", "_r": 0.001, "_v": 900, "_pip": 0.001, "_f": 4, "_c": 0.0001, "_t": new Date().getTime(), path: './private/stokes/cripto/'},
  { "_symbol": "AVAXUSD", "_n": "Avalanche vs Dólar", "_p": 18.00, "_type": "cripto-otc", "_r": 0.005, "_v": 900, "_pip": 0.001, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/cripto/'},
  */
  // ===================================================================== comms ======================================================================================================================
  //{ "_symbol": "GASOLINE", "_n": "Gasoline", "_p": 325.50, "_type": "comms", "_r": 0.01, "_v": 800, "_pip": 0.01, "_f": 2, "_c": 0.01, "_t": new Date().getTime(),path: './private/stokes/comms/', src:'/stock-icons/heating-oil.png'},
  { "_symbol": "GOLD", "_n": "Gold", "_p": 2458.75, "_type": "comms", "_r": 0.10, "_v": 800, "_pip": 1, "_f": 2, "_c": 0.02, "_t": new Date().getTime(), path: './private/stokes/comms/', src:'/stock-icons/gold.png' },
  { "_symbol": "SILVER", "_n": "Silver", "_p": 1551.50, "_type": "comms", "_r": 0.10, "_v": 900, "_pip": 0.01, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/comms/', src:'/stock-icons/silver.png' },
  { "_symbol": "PLATINUM", "_n": "Platinum", "_p": 114.20, "_type": "comms", "_r": 0.01, "_v": 900, "_pip": 0.1, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/comms/', src:'/stock-icons/platinum.png' },
  { "_symbol": "OIL", "_n": "Oil", "_p": 380.00, "_type": "comms", "_r": 0.01, "_v": 900, "_pip": 0.01, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/comms/', src:'/stock-icons/brent.png' },
 //{ "_symbol": "OLEO", "_n": "Óleo", "_p":250.00, "_type": "comms", "_r": 0.01, "_v": 900, "_pip": 0.01, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/comms/', src:'/stock-icons/oil.png' },
  { "_symbol": "CAFE", "_n": "Café", "_p": 115.40, "_type": "comms", "_r": 0.01, "_v": 900, "_pip": 0.001, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/comms/', src:'/stock-icons/cafe.png' },
  { "_symbol": "TRIGO", "_n": "Trigo", "_p": 200.00, "_type": "comms", "_r": 0.01, "_v": 900, "_pip": 0.001, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/comms/', src:'/stock-icons/trigo.png' },
  { "_symbol": "ACUCAR", "_n": "Açucar", "_p": 350.00, "_type": "comms", "_r": 0.01, "_v": 900, "_pip": 0.001, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/comms/', src:'/stock-icons/acucar.png' },
  { "_symbol": "SOJA", "_n": "Soja", "_p": 255.00, "_type": "comms", "_r": 0.01, "_v": 900, "_pip": 0.001, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/comms/', src:'/stock-icons/soja.png' },
  { "_symbol": "CACAU", "_n": "Cacau", "_p": 125.50, "_type": "comms", "_r": 0.01, "_v": 800, "_pip": 0.001, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path: './private/stokes/comms/', src:'/stock-icons/cacau.png' },
  { "_symbol": "MILHO", "_n": "Milho", "_p": 115.50, "_type": "comms", "_r": 0.01, "_v": 800, "_pip": 0.001, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path:'./private/stokes/comms/', src:'/stock-icons/milho.png' },
  { "_symbol": "ARROZ", "_n": "Arroz", "_p": 354.99, "_type": "comms", "_r": 0.01, "_v": 800, "_pip": 0.001, "_f": 2, "_c": 0.01, "_t": new Date().getTime(), path:'./private/stokes/comms/', src:'/stock-icons/arroz.png' },
  { "_symbol": "VACA", "_n": "Vaca", "_p": 845.74, "_type": "comms", "_r": 0.01, "_v": 800, "_pip": 0.001, "_f": 2, "_c": 0.001, "_t": new Date().getTime(), path:'./private/stokes/comms/', src:'/stock-icons/vaca.png' },
  //  
// ===================================================================== indices ======================================================================================================================
  { "_symbol": "ANG", "_n": "Angola Índice", "_p": 1470.00, "_type": "indices", "_r": 0.01, "_v": 900, "_pip": 0.01, "_f": 2, "_c": 0.001, "_t": new Date().getTime(), path: './private/stokes/indices/', src:'/stock-icons/angola.png' },

// =============================================================================== ações ============================================================================================================
{ "_symbol": "SNGLm", "_n": "Sonangol ações", "_p": 450.00, "_type": "ações", "_r": 0.01, "_v": 900, "_pip": 0.001, "_f": 2, "_c": 0.001, "_t": new Date().getTime(), path: './private/stokes/acoes/', src:'/stock-icons/sonagol.png' },
{ "_symbol": "UTELm", "_n": "Unitel ações", "_p": 230.00, "_type": "ações", "_r": 0.01, "_v": 900, "_pip": 0.001, "_f": 1.22, "_c": 0.001, "_t": new Date().getTime(), path: './private/stokes/acoes/', src:'/stock-icons/unitel.png' },
{ "_symbol": "MVCm", "_n": "Movicel ações", "_p": 150.00, "_type": "ações", "_r": 0.01, "_v": 900, "_pip": 0.001, "_f": 2, "_c": 0.001, "_t": new Date().getTime(), path: './private/stokes/acoes/', src:'/stock-icons/movicel.png' },
{ "_symbol": "OMTm", "_n": "Omatapalo ações", "_p": 230.05, "_type": "ações", "_r": 0.01, "_v": 900, "_pip": 0.001, "_f": 1.99, "_c": 0.001, "_t": new Date().getTime(), path: './private/stokes/acoes/', src:'/stock-icons/omatapolo.png' },


]

module.exports = {
  paresIndex,
}