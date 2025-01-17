const {Io, App} = require('../../config/express.config');
const accountsDb = require('../../private/db-config-models');
const {chat_upload_docs} = require('../../config/multer.cofig');
// get docs for clients
App.post('/api/v3/ino-markets/chat/suport/upload/docs', chat_upload_docs.single('uploaded_file'), function (req, res) {
    const url = "/data/docs/chat-docs/" + req.file.originalname;
    res.json(url);
});
//
App.post('/api/v3/admin/get/chat/support/messages', (req, res)=>{
    const result = accountsDb.findAllMessages();
    if(result){
        const menusms = [];
        result.forEach(ls => {
            let res = menusms.filter(res => res._userid === ls._userid)[0];
            if (!res){
                let fit = result.filter(fit => fit._userid === ls._userid);
                let reads = result.filter(read => read._isadmin === false);
                let off = result.filter(fit => fit._userid === ls._userid && fit._isadmin === false)
                let fits = fit[fit.length - 1];
                fits._onread = reads.length;
                fits._offreand = off.length;
                menusms.push(fits);
            }
        });
        res.json(menusms);
    }else{return res.json([])}
    
});
//
App.post('/api/v3/admin/get/chat/support/messages/byid', (req, res)=>{
    const {_userid} = req.body;
    const result = accountsDb.findMessagesById(_userid);
    if(result){ res.json(result); }
    else{return res.json([])}
});
// updateMessagesById
App.post('/api/v3/admin/get/chat/update/support/messages/byid', (req, res)=>{
    const {_userid, datas} = req.body;
    accountsDb.updateMessagesById(_userid, datas);
    res.json('sucess')
});
//
Io.on('connection', (client) => {
    console.log('\n\tnew client connected...');
    // getting sms with after connect new user
    client.on("support-messages", (res) => {
        // save datas
        accountsDb.createSuporteMesssage(res);
        client.broadcast.emit("support-messages-get-datas", res);
    });
    //
    client.on("send-suport-on-data", res => {
        const result = accountsDb.findMessagesById(res._userid);
        client.emit('send-suport-on-data', result);
    });
    //
    client.on("support-messages-typer", (res) => {
        // send for outher
        client.broadcast.emit("support-messages-get-typer", res);
    });
    // 
    client.on("support-messages-stop-typer", (res) => {
        // send for outher
        client.broadcast.emit("support-messages-get-stop-typer", res);
    });
});