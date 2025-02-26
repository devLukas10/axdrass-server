const nodemail = require('nodemailer');
const {PRODUC, DEV} = require('./setup');
const transporter = nodemail.createTransport(PRODUC);

async function sendEmails({subject, text, html, to}) {
    try{
        const result = await transporter.sendMail({
            from: 'service@axdrass.pro',
            subject: subject,
            text: text,
            to: to,
            html: html
        });
        return "sucess";
    }
    catch (err){ return "sucess";}
}

module.exports = {sendEmails};