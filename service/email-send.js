const nodemail = require('nodemailer');
const SMTP_CONFIG = require('./setup');
const transporter = nodemail.createTransport(SMTP_CONFIG);

async function sendEmails({subject, text, html, to}) {
    try{
        const result = await transporter.sendMail({
            from: 'inomarket@inomarket.online',
            subject: subject,
            text: text,
            to: to,
            html: html
        });
        return "sucess";
    }
    catch{ console.log('err to send...')}
}

module.exports = {sendEmails};