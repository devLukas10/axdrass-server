const {App} = require('../../config/express.config');
const backup = require('../../private/backup');
const {
createNotifications,
findAllUsersAccount,
findAllNotificationsBy,
updateNotificationsById,
findAllTradeHistoryBy,
updateTradeHistoryById,
findAllOrders,
} = require('../../private/db-config-models');
const {emailWithdrawsConfirmad} = require('../../service/views/template-exported');
// send notifications for all users
App.post('/api/v3/admin/send/notifications', (req, res)=>{
    const datas = req.body;
    let newDatas =  datas;
    const accountsdb = findAllUsersAccount();
    for (let x = 0; x < accountsdb.length; x++){
        let userid = accountsdb[x]._userid
        newDatas = {...newDatas, _userid: userid};
        createNotifications(newDatas);
    }
   res.json('sucess');
});
//
App.post('/api/v3/admin/get/noitifications/by', async (req, res)=>{
    const {_userid} = req.body;
    const datas = findAllNotificationsBy(parseInt(_userid));
    res.json(datas);
});
//
App.post('/api/v3/admin/update/noitifications/by', async (req, res)=>{
    const data = req.body;
    if (data) {
        updateNotificationsById(data);
        return res.json('sucess');
    }
});
//
App.post('/api/v3/admin/get/withdraws/request/by', async (req, res)=>{
    const {_userid} = req.body;
    const datas = findAllTradeHistoryBy(parseInt(_userid));
    res.json(datas);
});
App.post('/api/v3/admin/confirm/withdraws/request/by', async (req, res)=>{
    const datas = req.body;
    const accountsdb = findAllUsersAccount();
    const account = accountsdb.filter(ls => ls._userid === datas._userId)[0];
    const {_firstname, _email} = account;
    updateTradeHistoryById(datas);
    emailWithdrawsConfirmad({username: _firstname, to: _email, subjet: "Seu saque foi aprovada", data: datas});
    return res.json('sucess');
});
//

//  for backup
App.post('/api/v3/admin/get-all/trades/datas/running', async (req, res)=>{
    const result = findAllOrders();
    res.json(result);
});
App.post('/api/v3/admin/config/get-all/datas/backup', async (req, res)=>{
    const result = backup();
    res.json(result);
});