const fs = require('fs');
const path = require('path')
const asstdir = path.join(__dirname, 'stokes');
const messagedir = path.join(__dirname, 'data', 'messagedb');
const ordersdir = path.join(__dirname, 'data', 'orders-accountsdb');
const tradetransactions = path.join(__dirname, 'data', 'trades-accountsdb');
const useraccounts = path.join(__dirname, 'data', 'users-accountsdb');
const chatdocs = path.join(__dirname, 'data/docs', 'chat-docs');
const kycdoc = path.join(__dirname, 'data/docs', 'kyc-docs');


const backup = () => {
    const datas = [];
    var res1 = fs.readdirSync(ordersdir);
    var res2 = fs.readdirSync(tradetransactions);
    var res3 = fs.readdirSync(useraccounts);
    var res4 = fs.readdirSync(messagedir);
    var res5 = fs.readdirSync(asstdir);
    var res6 = fs.readdirSync(chatdocs);
    var res7 = fs.readdirSync(kycdoc);
    //
    res5.forEach(ls => {
        var res = fs.readdirSync(path.join(__dirname, 'stokes', ls));
        let dir = '/stokes/'+ ls 
        res.map(x => datas.push({_name: ls, _data: x, _url: dir + '/' + x}) );
    });
    //
    res1.map(ls => datas.push({_name:"orders-accountsdb", _data: ls, _url: '/data/orders-accountsdb/' + ls}));
    res2.map(ls => datas.push({_name:"trades-accountsdb", _data: ls, _url: '/data/trades-accountsdb/' + ls}));
    res3.map(ls => datas.push({_name:"users-accountsdb", _data: ls, _url: '/data/users-accountsdb/' + ls}));
    res4.map(ls => datas.push({_name:"messagedb", _data: ls, _url: '/data/messagedb/' + ls}));
    res6.map(ls => datas.push({_name:"chat-docs", _data: ls, _url: '/data/docs/chat-docs/' + ls}));
    res7.map(ls => datas.push({_name:"kyc-docs", _data: ls, _url: '/data/docs/kyc-docs/' + ls}));
    
    return datas;
}

module.exports = backup;