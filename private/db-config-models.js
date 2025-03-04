const fs = require('fs');
const {BSON} = require('bson');
const path = require('path');
const tradeDir = './private/data/trades-accountsdb/';
const ordersDir = './private/data/orders-accountsdb/';
const usereDir = './private/data/users-accountsdb/';
const messageDir = './private/data/messagedb/';

//
const usersFilename = 'axdrass-clientes.db';
const notifiFilename = 'axdrass-notifications.db';
const tradeFilename = 'axdrass-trades-accounts.db'
// Função para escrever dados BSON em um arquivo usando streams
function create(dirname, filename, data) {
    const dirPath = path.resolve(dirname);
    const filePath = path.join(dirPath, `${filename}.bson`);
    fs.mkdirSync(dirPath, { recursive: true });
    try {
        const jsonData = BSON.serialize({datas: data});  // Formatar dados em JSON
        fs.writeFileSync(filePath, jsonData);  // Escrever no arquivo de forma síncrona
    } catch (err) {
        console.error('Erro ao salvar arquivo:', err);
    }
}
// function read all datas
function findAll(filename){
    try {
        const file = fs.readFileSync(usereDir+filename+'.bson');
        const data = BSON.deserialize(file);
        const series = data.datas;
        return series.datas;
    } catch (err){ return [] }
}
function findAll2(dir, filename){
    try {
        const file = fs.readFileSync(dir + filename + '.bson');
        const data = BSON.deserialize(file);
        return data.datas;
    } catch (err){ return [] }
}
// Função para ler o arquivo de forma segura
const readFileSafe = (filename) => {
    try {
        const data = fs.readFileSync(filename);
        const file = BSON.deserialize(data)
        return file.datas;  // Tenta fazer o parse do conteúdo JSON
    } catch (err) {
        console.error('Erro ao ler ou parsear o arquivo:', err);
        return [];  // Retorna um array vazio em caso de erro
    }
};

/* 
*   
*/
/* ===================================== for clients get and create accounts ============================== */
// for clients get and create accounts
function createUserAccounts(datas){
    if (fs.existsSync(usereDir + usersFilename +'.bson')){
        const data = findAll2(usereDir, usersFilename);
        data.push(datas);
        create(usereDir, usersFilename, data);
        return true;
    }
    else {
        create(usereDir, usersFilename, [datas]);
        return true;
    }
}
//
function findAllUsersAccount() {
    if (fs.existsSync(usereDir + usersFilename +'.bson')){
        const res = findAll2(usereDir, usersFilename);
        return res;
    }
    else {
        return [];
    }
}
//
function findUsersAccountBy(args) {
    if (fs.existsSync(usereDir + usersFilename +'.bson')){
        const res = findAll2(usereDir, usersFilename);
        const account = res.filter(ls => ls._userid === args || ls._email === args) [0] || []
        return account;
    }
    else {
        return false;
    }
}
//
function updateUserAccounts(datas){
    if (fs.existsSync(usereDir + usersFilename +'.bson')){
        const res = findAll2(usereDir, usersFilename);
        const upd = res.map(ls => ls._userid === datas._userid ? datas : ls);
        create(usereDir, usersFilename, upd);
        return true;
    }else{ return false; }
}
// new 
function removeUsersAccountBy(data){
    try{
        let res = readFileSafe(usereDir + usersFilename + '.bson');;
        let upd = res.filter(ls => ls._userid !== data._userid);
        create(usereDir, usersFilename, upd);
        return 'sucess';
    }
    catch{
        return 'err'
    }
}
/* ===================================== for accounts trades ============================== */
// for accounts trades
function createTradeAccounts(datas){
    if(fs.existsSync(tradeDir + tradeFilename +'.bson')){
        let data = findAll2(tradeDir, tradeFilename).datas;
        if (data.length !== 0){
            data.push(datas);
            create(tradeDir, tradeFilename, {datas: data});
            return "sucess";
        }
        else{
            create(tradeDir, tradeFilename, {datas: [datas]});
            return "sucess";
        }
    } else {
        create(tradeDir, tradeFilename, {datas: [datas]});
        return "sucess";
    }
   
}
//
function findAllTradesAccounts(){
    if(fs.existsSync(tradeDir + tradeFilename +'.bson')){
        let data = findAll2(tradeDir, tradeFilename).datas;
        return data;
    } else {
        return [];
    }
}
//
function updateTradeAccount(datas) {
    if(fs.existsSync(tradeDir + tradeFilename +'.bson')){
        let data = findAll2(tradeDir, tradeFilename).datas;
        const upd = data.map(ls => ls._login === datas._login ? datas : ls);
        create(tradeDir, tradeFilename, {datas: upd});
        return "sucess";
    }
    return [];
}
// new 
function removeTradeAccountBy(data){
    try{
        let res = findAll2(tradeDir, tradeFilename).datas;
        let upd = res.filter(ls => ls._login !== data._login);
        create(tradeDir, tradeFilename, {datas: upd});
        return 'sucess';
    }
    catch{
        return 'err'
    }
}
/* ===================================== for accounts trades historyBy ============================== */
function findAllTradeHistoryBy(_login){
    const filename = 'trade-history-of-'+ _login +'.db';
    if(fs.existsSync(tradeDir + filename +'.bson')){
        let data = findAll2(tradeDir, filename).datas;
        return data;
    } else {
        return false;
    }
}
//
function createTradeHistory(datas){
    const filename = 'trade-history-of-'+ datas._login +'.db';
    if(fs.existsSync(tradeDir + filename +'.bson')){
        let data = findAll2(tradeDir, filename).datas;
        if (data.length !== 0){
            data.push(datas);
            create(tradeDir, filename, {datas: data});
            return "sucess";
        }
        else{
            create(tradeDir, filename, {datas: [datas]});
            return "sucess";
        }
    } else {
        create(tradeDir, filename, {datas: [datas]});
        return "sucess";
    }
}
//
function updateTradeHistory(datas){
    const filename = 'trade-history-of-'+ datas._login +'.db';
    if(fs.existsSync(tradeDir + filename +'.bson')){
        let data = findAll2(tradeDir, filename).datas;
        const upd = data.map(ls => ls._login === datas._login && ls._transId === datas._transId ? datas : ls);
        create(tradeDir, filename, {datas: upd});
        return "sucess";
    }
    return [];
}
function updateTradeHistoryById(datas){
    const filename = 'trade-history-of-'+ datas._login +'.db';
    if(fs.existsSync(tradeDir + filename +'.bson')){
        let data = findAll2(tradeDir, filename).datas;
        const upd = data.map(ls => ls._login === datas._login && ls._transId === datas._transId ? {...ls, _state: datas._state} : ls);
        create(tradeDir, filename, {datas: upd});
        return "sucess";
    }
    return [];
}
/* ===================================== for all orders ============================== */
// for orders
function createNewOrders(datas){
    const filename = 'orders-of-' + datas._login + '.db';
    if(fs.existsSync(ordersDir + filename +'.bson')){
        let data = findAll2(ordersDir, filename).datas;
        if (data.length !== 0){
            data.push(datas);
            create(ordersDir, filename, {datas: data});
            return "sucess";
        }
        else{
            create(ordersDir, filename, {datas: [datas]});
            return "sucess";
        }
    } else {
        create(ordersDir, filename, {datas: [datas]});
        return "sucess";
    }
}
function findAllOrders(){
    let dir = fs.readdirSync(ordersDir, {encoding: 'utf-8'});
    let result = [];
    for (let x = 0; x < dir.length; x++){
        let filename = dir[x];
        if (filename.endsWith('.bson')) {
            const file = fs.readFileSync(ordersDir + filename);
            const data = BSON.deserialize(file);
            const datas = data.datas.datas;
            datas.map(ls => result.push(ls))
            //result = datas;
        }
    }
    return result;
}
function findAllOrdersBy(_login){
    const filename = 'orders-of-' + _login + '.db';
    if(fs.existsSync(ordersDir + filename +'.bson')){
        let data = findAll2(ordersDir, filename).datas;
        const result = data.filter(ls => ls._login === _login) || [];
        return result;
    } else {
        return false;
    }
}
function findOneOrdersBy(_login){
    const filename = 'orders-of-' + _login + '.db';
    if(fs.existsSync(tradeDir + filename +'.bson')){
        let data = findAll2(tradeDir, filename).datas;
        const result = data.filter(ls => ls._login === _login)[0] || false;
        return result;
    } else {
        return false;
    }

}
function updateOrderBy(datas){
    const filename = 'orders-of-' + datas._login + '.db';
    if(fs.existsSync(ordersDir + filename +'.bson')){
        let data = findAll2(ordersDir, filename).datas;
        const upd = data.map(ls => ls._login === datas._login && ls._transId === datas._transId ? datas : ls);
        create(ordersDir, filename, {datas: upd});
        return upd;
    } else {
        return [];
    }
}
function removeOrderBy(datas){
    const filename = 'orders-of-' + datas._login + '.db';
    if(fs.existsSync(ordersDir + filename +'.bson')){
        let data = findAll2(ordersDir, filename).datas;
        const orders = data.filter(ls => ls._transId !== datas._transId );
        create(ordersDir, filename, {datas: orders});
        return orders;
    } else {
        return [];
    }
}
/* ===================================== for chat sms ============================== */
// for chat sms
function createSuporteMesssage(datas){
    const filename = 'suporte-axdrass';
    if(fs.existsSync(messageDir + filename+'.bson')){
        let data = findAll2(messageDir, filename).datas;
        const fileDatas = data
        if (fileDatas.length !== 0){
            fileDatas.push(datas);
            create(messageDir, filename, {datas: fileDatas});
        }
        else{
            create(messageDir, filename, {datas: [datas]});
        }
    } else {
        create(messageDir, filename, {datas: [datas]});
    }
    return "sucess";
}
function findAllMessages(){
    const filename = 'suporte-axdrass';
    if(fs.existsSync(messageDir + filename+'.bson')){
        const result = findAll2(messageDir, filename).datas;
        return result;
    }else{ return false}
    
}
function findMessagesById(id){
    const filename = 'suporte-axdrass';
    if(fs.existsSync(messageDir + filename+'.bson')){
        const result = findAll2(messageDir, filename).datas;
        const res = result.filter(ls => parseInt(ls._userid) === parseInt(id));
        return res;
    }else{ return false}    
}
function updateMessagesById(id, datas = {}){
    const filename = 'suporte-axdrass';
    if(fs.existsSync(messageDir + filename+'.bson')){
        const result = findAll2(messageDir, filename).datas;
        const res = result.map(ls => parseInt(ls._userid) === parseInt(id) ? {...ls, _isadmin: datas._isadmin, _isread: datas._isread} : ls);
        create(messageDir, filename, {datas: res});
    }else{ return false}  
}
/* ===================================== for notifications ============================== */

function createNotifications(datas){
    if (fs.existsSync(usereDir + notifiFilename +'.bson')){
        const data = findAll2(usereDir, notifiFilename);
        data.push(datas);
        create(usereDir, notifiFilename, data);
        return true;
    }
    else {
        create(usereDir, notifiFilename, [datas]);
        return true;
    }
}
//
function findAllNotificationsBy(_userid) {
    if (fs.existsSync(usereDir + notifiFilename +'.bson')){
        const res = findAll2(usereDir, notifiFilename);
        const account = res.filter(ls => ls._userid === _userid ) || []
        return account;
    }
    else {
        return false;
    }
}
function updateNotificationsBy(datas){
    if (fs.existsSync(usereDir + notifiFilename +'.bson')){
        const res = findAll2(usereDir, notifiFilename);
        const upd = res.map(ls => ls._userid === datas._userid ? {...ls, _state: true} : ls);
        create(usereDir, notifiFilename, upd);
        return true;
    }else{ return false; }
}
function updateNotificationsById(datas){
    if (fs.existsSync(usereDir + notifiFilename +'.bson')){
        const res = findAll2(usereDir, notifiFilename);
        const upd = res.map(ls => ls._userid === datas._userid && ls._transId === datas._transId ? {...ls, _state: true} : ls);
        create(usereDir, notifiFilename, upd);
        return true;
    }else{ return false; }
}







module.exports = {
    findAll,
    // for trade accounts
    createTradeAccounts,
    createTradeHistory,
    findAllTradesAccounts,
    removeTradeAccountBy,
    //
    findAllTradeHistoryBy,
    updateTradeAccount,
    updateTradeHistory,
    updateTradeHistoryById,
    // for orders
    createNewOrders,
    findAllOrders,
    findOneOrdersBy,
    findAllOrdersBy,
    updateOrderBy,
    removeOrderBy,
    // new chats
    createSuporteMesssage,
    findAllMessages,
    findMessagesById,
    updateMessagesById,
    // users accounts
    findAllUsersAccount,
    findUsersAccountBy,
    createUserAccounts,
    updateUserAccounts,
    removeUsersAccountBy,
    // for notifications
    createNotifications,
    findAllNotificationsBy,
    updateNotificationsBy,
    updateNotificationsById,
}