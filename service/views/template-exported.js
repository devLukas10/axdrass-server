const ejs = require('ejs');
const path = require('path');
const fs = require('fs');
const {sendEmails} = require('../email-send');

//
const sendAlertEmail = ({to, username}) => {
    const template = path.join(__dirname, 'email-alerts.ejs');
    //
    ejs.renderFile(template, { username: username }, (err, html) => {
        if (err) {
          console.log('Erro ao renderizar o template:', err);
          return;
        }
        sendEmails({subject: "Alerta de segurança, tentativa de criação de uma nova conta axdrass", to, html});
    });
}
//
const emailConfirm = ({to, username, code, subjet}) => {
    const template = path.join(__dirname, 'email-confirm.ejs');
    //
    ejs.renderFile(template, { username, code }, (err, html) => {
        if (err) {
          console.log('Erro ao renderizar o template:', err);
          return;
        }
        sendEmails({subject: subjet, to, html})
    });
}
const emailPasswordCheck = ({to, username, code, subjet}) => {
    const template = path.join(__dirname, 'email-passoword-check.ejs');
    //
    ejs.renderFile(template, { username, code }, (err, html) => {
        if (err) {
          console.log('Erro ao renderizar o template:', err);
          return;
        }
        sendEmails({subject: subjet, to, html})
    });
}
const emailPasswordUpdated = ({to, username, subjet}) => {
    const template = path.join(__dirname, 'email-password-updated.ejs');
    //
    ejs.renderFile(template, { username }, (err, html) => {
        if (err) {
          console.log('Erro ao renderizar o template:', err);
          return;
        }
        sendEmails({subject: subjet, to, html})
    });
}
//
const emailDepositFounded = ({username, amount, name, login, subjet, to}) => {
    const template = path.join(__dirname, 'email-deposit-fonded.ejs');
    //
    ejs.renderFile(template, { username, amount, name, login }, (err, html) => {
        if (err) {
          console.log('Erro ao renderizar o template:', err);
          return;
        }
        sendEmails({subject: subjet, to, html})
    });
}
const emailVerifyWithdraws = ({data}) => {
    const template = path.join(__dirname, 'email-withdraw-check.ejs');
    //
    ejs.renderFile(template, { data }, (err, html) => {
        if (err) {
          console.log('Erro ao renderizar o template:', err);
          return;
        }
        sendEmails({subject: data._subjet, to: data._email, html});
    });
}
const emailWithdrawsConfirmad = ({username, to, subjet, data}) => {
    const template = path.join(__dirname, 'email-withdraws-confimed.ejs');
    //
    ejs.renderFile(template, { username, data }, (err, html) => {
        if (err) {
          console.log('Erro ao renderizar o template:', err);
          return;
        }
        sendEmails({subject: subjet, to, html});
    });
}

module.exports = {
    sendAlertEmail,
    emailConfirm,
    emailPasswordCheck,
    emailPasswordUpdated,
    emailDepositFounded,
    emailVerifyWithdraws,
    emailWithdrawsConfirmad,
}