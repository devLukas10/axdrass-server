const {App} = require('../../config/express.config');
const {emailDepositFounded} = require('../../service/views/template-exported');
const {
findUsersAccountBy,
findAllTradesAccounts,
updateTradeAccount,
createTradeHistory,
findAllTradeHistoryBy,
findAllUsersAccount,
removeTradeAccountBy,
removeUsersAccountBy,
removeOrderBy,
} = require('../../private/db-config-models');
const {calculateSwaps} = require('../../config/trade-options');


//
App.post('/api/v3/admin/get-all/users/accounts', (req, res)=>{
    const account = findAllUsersAccount();
    return res.json(account);
});
App.post('/api/v3/admin/get-all/users/trdade/accounts', (req, res)=>{
    const account = findAllTradesAccounts();
    return res.json(account);
});
//
App.post('/api/v3/admin/search/users/trdade/accounts', (req, res)=>{
    const {login} = req.body;
    const accountsdb = findAllTradesAccounts();
    const tradeHistory = findAllTradeHistoryBy(parseInt(login)) || [];
    const historys = tradeHistory.filter(ls => ls._is === 'deposit');
    const account = accountsdb.filter(ls => ls._login === parseInt(login)) [0] || false;
    if (!account){return res.json(false)}
    return res.json({account, historys})
});
// new params 
App.post('/api/v3/admin/delete/trade/account/by', async (req, res)=>{
    const data = req.body;
    let resu = removeTradeAccountBy(data);
    res.json(resu)
});
// new params 
App.post('/api/v3/admin/delete/users/account/by', async (req, res)=>{
    const data = req.body;
    let resu = removeUsersAccountBy(data);
    res.json(resu)
});
// new params 
App.post('/api/v3/admin/delete/accounts/orders/by', async (req, res)=>{
    const order = req.body;
    removeOrderBy(order);
    const accountsDb = findAllTradesAccounts();
    const accounts = accountsDb.filter(ls => ls._login === parseInt(order._login))[0] || false;
    if(!accounts){ return res.json('sucess') }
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
    removeOrderBy(order);
    createTradeHistory(history);
    res.json('sucess');
    return;
    
});
// ==========================================================
App.post('/api/v3/admin/create/deposit/by/users', (req, res)=>{
    const {account, datas} = req.body;
    const users = findUsersAccountBy(account._userId);
    const accounts = findAllTradesAccounts();
    var responce = updateTradeAccount(account);
    createTradeHistory(datas);
    if (users._reference){
        const user = users._reference;
        if (user._ref_login){
            let refaccount = accounts.filter(ls => ls._login === user._ref_login)[0];
            let rate = parseFloat(datas._amount) * 0.004;
            let history = datas;
            let upd = refaccount;
            upd = {...upd, _balance: parseFloat(upd._balance) + rate}
            history = {...history,
                _login: user._ref_login,
                _userId: user._ref_id,
                _amount: rate
            }
            updateTradeAccount(upd);
            createTradeHistory(history);
        }
    }
    if(responce  === "sucess"){
        const {_firstname, _email} = users;
        var date = new Date().toLocaleString();
        emailDepositFounded({username: _firstname, amount: datas._amount, name: datas._name, login: datas._login,
            to: _email, subjet: `Seus fundos estão prontos para negociação (${date})`
        })
        return res.json('sucess');   
    }
    return false
});