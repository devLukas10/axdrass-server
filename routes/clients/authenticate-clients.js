const {App} = require('../../config/express.config');
const {sendEmails} = require('../../service/email-send');
const emailConfirmTemplate = require('../../service/template/email-confirm');
const {
    AlertAccounts1, 
    UpdatePassemailCheck,
    passwordUpdatedSucess,
    EmailVerifyWithdraws,
} = require('../../service/template/Altert-email');
const {
findUsersAccountBy,
createUserAccounts,
updateUserAccounts,
} = require('../../private/db-config-models');
// valid e-mails
App.post('/api/v3/ino-markets/auth/users/emails', async (req, res)=>{
    const {username,codes,email,is, subjet} = req.body;
    const user_one = findUsersAccountBy(email);
    console.log(codes)
    if ( is === "verify-email" ){
        if ( user_one !== false ){
            if(user_one._email === email){
                const {_email, _firstname} = user_one;
                const html = AlertAccounts1({username: _firstname});
                sendEmails({subject: "Alerta de segurança, tentativa de criação de uma nova conta axdrass", to: _email, html});
                res.json('err');
            }else{
                const html = emailConfirmTemplate({username, codes});
                sendEmails({subject: subjet, to: email, html});
                res.json('sucess');
            }
        } else {
            const html = emailConfirmTemplate({username, codes});
            sendEmails({subject: subjet, to: email, html});
            res.json('sucess');
        }
    }
    else if(is === 'password-email'){
        if( user_one !== false ){
            const {_email, _firstname} = user_one;
            const html = UpdatePassemailCheck({username: _firstname, codes});
            sendEmails({subject: subjet, to: email, html});
            res.json(user_one);
        }else{res.json('err');}
    }
    else if(is === 'withdraw-confim'){
        const html = EmailVerifyWithdraws(req.body);
        sendEmails({subject: subjet, html, to: email});
        res.json("sucess");
    }
});
// cheacking and create users account
App.post('/api/v3/ino-markets/auth/users/create/accounts', async (req, res)=>{
    const datas = req.body;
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
    var html = passwordUpdatedSucess({username: datas._firstname});
    sendEmails({subject: "Palavra passe atualizado com sucesso.", to: datas._email, html});
    res.json('sucess');
});