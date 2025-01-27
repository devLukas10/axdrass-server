const {App} = require('../../config/express.config');
const {
findUsersAccountBy,
createUserAccounts,
createTradeAccounts,
updateUserAccounts,
} = require('../../private/db-config-models');
//
const {
    sendAlertEmail,
    emailConfirm,
    emailPasswordCheck,
    emailPasswordUpdated,
    emailVerifyWithdraws,
} = require('../../service/views/template-exported');
// valid e-mails
App.post('/api/v3/ino-markets/auth/users/emails', async (req, res)=>{
    const {username,codes,email,is, subjet} = req.body;
    const user_one = findUsersAccountBy(email);
    console.log(codes, req.body._codes)
    if ( is === "verify-email" ){
        if ( user_one !== false ){
            if(user_one._email === email){
                const {_email, _firstname} = user_one;
                sendAlertEmail({to: _email, username: _firstname});
                res.json('err');
                return
            }else{
                emailConfirm({to: email, code: codes, subjet, username: '' })
                res.json('sucess');
                return
            }
        } else {
            emailConfirm({to: email, code: codes, subjet, username: username })
            res.json('sucess');
            return
        }
    }
    else if(is === 'password-email'){
        if( user_one !== false ){
            const {_email, _firstname} = user_one;
            emailPasswordCheck({username: _firstname, to: _email, code: codes, subjet});
            res.json(user_one);
            return;
        }else{res.json('err');}
    }
    else if(is === 'withdraw-confim'){
        emailVerifyWithdraws({data: req.body});
        res.json("sucess");
    }
});
// cheacking and create users account
App.post('/api/v3/ino-markets/auth/users/create/accounts', async (req, res)=>{
    const datas = req.body;
    if (datas._reference){
        let account = {
            _userid: datas._userid,
            _firstname: datas._firstname,
            _email: datas._email,
            _reference: datas._reference,
        }
        createTradeAccounts(account);
    }
    var response = createUserAccounts(datas);
    if (response){
        res.json('sucess');
    }else{res.json('err');}

});
// authenticate user for login
App.post('/api/v3/ino-markets/auth/users/login/accounts', async (req, res)=>{
    const {_email, _password} = req.body;
    const user_one = findUsersAccountBy(_email);
    if(user_one !== false){
        if (user_one._email !== _email){ return res.json('err-not-found');}
        if(user_one._password === _password){ return res.json(user_one); }
        if (user_one._password !== _password) { return res.json('err-pass'); }
    }
    else{res.json('err-not-found');}
});
// update users accounts
App.post('/api/v3/ino-markets/auth/users/update/accounts', async (req, res)=>{
    const datas = req.body;
    updateUserAccounts(datas);
    emailPasswordUpdated({username: datas._firstname, to: datas._email, subjet: "Palavra passe atualizado com sucesso."});
    res.json('sucess');
});