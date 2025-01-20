const nodemail = require('nodemailer');
const {PRODUC, DEV} = require('./setup');
const transporter = nodemail.createTransport(DEV);

async function sendEmails({subject, text, html, to}) {
    try{
        const result = await transporter.sendMail({
            //from: 'inomarket@inomarket.online',
            subject: subject,
            text: text,
            to: to,
            html: html
        });
        return "sucess";
    }
    catch (err){ console.log(err)}
}

module.exports = {sendEmails};