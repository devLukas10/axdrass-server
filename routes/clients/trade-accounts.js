const {App} = require('../../config/express.config');
const {
findAllUsersAccount,
createTradeAccounts,
findAllTradesAccounts,
updateTradeAccount,
createTradeHistory,
findAllTradeHistoryBy,
updateTradeHistory,
findAllNotificationsBy,
updateNotificationsBy,
createNotifications,
} = require('../../private/db-config-models');

// ================ login trades accounts ======================
App.post('/api/v3/ino-markets/login/manages/accounts', async (req, res)=>{
    const {_login, _password, _userId, _accountIs} = req.body;
    const accountsdb = findAllTradesAccounts();
    const check = accountsdb.filter(ls => ls._login === parseInt(_login) && ls._accountIs === _accountIs )[0] || false;
    if (check){
        if (check._userId === _userId || check._managesId === _userId){ return res.json(false)}
        if (check._password !== _password){return res.json('pass-err')}
        else {
            return res.json(check)
        }
    }else{ return res.json('err-acct') }
});
// ================ Create trades accounts ======================
App.post('/api/v3/ino-markets/create/trades/accounts', (req, res)=>{
    const {users} = req.body;
    const response = createTradeAccounts(users);
    if (response === 'sucess'){ setTimeout(()=>{ res.json(users); }, 1200); }
});
// ================ get trades accounts ======================
App.post('/api/v3/ino-markets/get/accounts', async (req, res)=>{
    const {_userId, _login, _password, _manages} = req.body;
    const accountsdb = findAllTradesAccounts();
    const useraccounts = findAllUsersAccount();
    const tradeHistory = findAllTradeHistoryBy(_login) || [];
    if (accountsdb){
        const transfers = tradeHistory.filter(ls => ls._is === 'transfers');
        const historys = tradeHistory.filter(ls => ls._is === 'withdraws');
        const trades = tradeHistory.filter(ls => ls._is === 'trades');
        const deposit = tradeHistory.filter(ls => ls._is === 'deposit');
        // novas linhas atualizado...
        const affiliate_account = useraccounts.filter(ls => ls._reference) || [];
        const affiliates = affiliate_account.length > 0 ? affiliate_account.filter(ls => ls._reference._ref_id === parseInt(_userId)) || [] : [];
        const accounts = accountsdb.filter(ls => ls._userId === _userId) || [];
        const accountManages = [];
        const account =  accounts.filter(ls => ls._login === _login && ls._password === _password)[0] || {};
        //
        if (_manages){
            accountsdb.forEach(item => {
                var isactive =  _manages.filter(ls => ls._login === item._login && ls._password === item._password)[0];
                if(isactive){
                    accountManages.push(isactive);
                }
            });
        }
        // atualizado
        res.json({accounts, historys, trades, account, transfers, accountManages, deposit, affiliates});
        return;
    }
    // atualizado
    res.json({accounts:[], historys:[], trades:[], account:{}, transfers:[], accountManages:[], deposit: [], affiliates:[]});
    //
});
// ================ update trades accounts ======================
App.post('/api/v3/ino-markets/update/trades/accounts', async (req, res)=>{
    const {datas} = req.body;
    const response = updateTradeAccount(datas);
    if (response === 'sucess'){res.json(response)}
});

/* ===================================== for account management ============================== */
// create withdraws
App.post('/api/v3/ino-markets/create/withdraws', async (req, res)=>{
    const {_login, _amount, _is, _state, _transId} = req.body;
    const accountsdb = findAllTradesAccounts();
    const tradeHistory = findAllTradeHistoryBy(_login);
    var account = accountsdb.filter(ls => ls._login === _login)[0] || {};
    const form = {
        _title: "Pedido de saque",
        _context: "Novo pedido de saque de "+ account._name,
        _is: 'widthdraws',
        _created_at: new Date().getTime(),
        _transId: _transId,
        _state: false,
        _login: _login,
        _userid: 947344147,
    };
    account = {...account,
        _withdraw: parseFloat(account._withdraw) + parseFloat(_amount),
        _balance: parseFloat(account._balance) - parseFloat(_amount),
        _margin: parseFloat(account._balance) - parseFloat(_amount),
        _balanceProfit:  parseFloat(account._balance) - parseFloat(_amount),
        _marginDisponible: parseFloat(account._balance) - parseFloat(_amount),
    }
    if (tradeHistory){
        const checks = tradeHistory.filter(ls => ls._is === _is && ls._state === _state)[0];
        if (checks){ res.json('err-204'); }
        else {
            updateTradeAccount(account);
            createTradeHistory(req.body); // create new trade history
            createNotifications(form);  // create new datas
            res.json(account);
        }
    }else{
        updateTradeAccount(account);
        createTradeHistory(req.body); // create new trade history
        createNotifications(form);  // create new datas
        res.json(account);
    }
});
// create deposite
App.post('/api/v3/ino-markets/create/deposite/by/', async (req, res)=>{
    const { _login, _amount, } = req.body;
    const accountsdb = findAllTradesAccounts();
    var account = accountsdb.filter(ls => ls._login === _login)[0] || {};
    account = {...account,
        _withdraw: parseFloat(account._withdraw) + parseFloat(_amount),
        _balance: parseFloat(account._balance) + parseFloat(_amount),
        _margin: parseFloat(account._balance) + parseFloat(_amount),
        _balanceProfit:  parseFloat(account._balance) + parseFloat(_amount),
        _marginDisponible: parseFloat(account._balance) + parseFloat(_amount),
    }
    updateTradeAccount(account);
    createTradeHistory(req.body); // create new trade history
    updateTradeHistory(req.body)
    res.json(account);
});
// create transfers
App.post('/api/v3/ino-markets/create/transfers', async (req, res)=>{
    const {from, to, order} = req.body;
    const accountsdb = findAllTradesAccounts();
    var from_account = accountsdb.filter(ls => ls._login === from._login)[0] || {};
    var to_account = accountsdb.filter(ls => ls._login === to._login)[0] || {};
    var order_1 = order;
    var order_2 = order
    from_account = {...from_account,
        _withdraw: parseFloat(from_account._withdraw) + parseFloat(order._from_amount),
        _balance: parseFloat(from_account._balance) - parseFloat(order._from_amount),
        _margin: parseFloat(from_account._balance) - parseFloat(order._from_amount),
        _balanceProfit:  parseFloat(from_account._balance) - parseFloat(order._from_amount),
        _marginDisponible: parseFloat(from_account._balance) - parseFloat(order._from_amount),
    };
    to_account = {...to_account,
        _deposit: parseFloat(to_account._deposit) + parseFloat(order._to_amount),
        _balance: parseFloat(to_account._balance) + parseFloat(order._to_amount),
        _margin: parseFloat(to_account._balance) + parseFloat(order._to_amount),
        _balanceProfit:  parseFloat(to_account._balance) + parseFloat(order._to_amount),
        _marginDisponible: parseFloat(to_account._balance) + parseFloat(order._to_amount),
    };
    //
    order_1 = {...order_1, _login: from._login, _amount: order._from_amount}
    order_2 = {...order_2, _login: to._login, _amount: order._to_amount}
    //
    updateTradeAccount(from_account);
    updateTradeAccount(to_account);
    createTradeHistory(order_1); // create new trade history
    createTradeHistory(order_2); // create new trade history
    res.json({from_account, to_account});
});

/* ===================================== for account ============================== */
App.post('/api/v3/ino-markets/get/noitifications/by', async (req, res)=>{
    const {_userid} = req.body;
    const datas = findAllNotificationsBy(parseInt(_userid));
    res.json(datas);
});
//
App.post('/api/v3/ino-markets/update/noitifications/by', async (req, res)=>{
    const data = req.body;
    if (data) {
        updateNotificationsBy(data);
        return res.json('sucess');
    }
});