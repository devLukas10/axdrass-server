const {App} = require('../../config/express.config');
const {sendEmails} = require('../../service/email-send');
const {EmailDepositFounded} = require('../../service/template/Altert-email');
const {
findUsersAccountBy,
findAllTradesAccounts,
updateTradeAccount,
createTradeHistory,
findAllTradeHistoryBy,
findAllUsersAccount,
} = require('../../private/db-config-models');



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

// ==========================================================
//
App.post('/api/v3/admin/create/deposit/by/users', (req, res)=>{
    const {account, datas} = req.body;
    const users = findUsersAccountBy(account._userId);
    var responce = updateTradeAccount(account);
    createTradeHistory(datas)
    if(responce  === "sucess"){
        const {_firstname, _email} = users;
        var date = new Date().toLocaleString();
        const html = EmailDepositFounded(_firstname, datas._amount, datas._name, datas._login);
        const resEmail = sendEmails({subject: `Seus fundos estão prontos para negociação (${date})`,to: _email, html,})
        return res.json('sucess');   
    }
    return false
});