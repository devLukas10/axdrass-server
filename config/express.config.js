const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser')
const HTTP = require("http");
const WebSocket = require('ws');
const App = express();

/* ============================================== */
//  configurations moldwares
App.use(cors());

//  configurations moldwares
const server = HTTP.createServer(App);
const Io = require('socket.io')(server);

const wss3 = new WebSocket.Server({ port: 8600 });
const wss2 = new WebSocket.Server({ port: 9100 })
// parse application/x-www-form-urlencoded
    App.use(bodyParser.urlencoded({ extended: false }));
// parse application/json
    App.use(bodyParser.json());
    App.use(express.static('./public'));
    App.use(express.static('./private'));

module.exports = {App, server, Io, wss3, wss2}