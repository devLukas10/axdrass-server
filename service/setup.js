module.exports = {
    PRODUC: {
        host: 'smtp.zoho.com',       // Servidor SMTP do Zoho
        port: 465,                  // Porta SMTP (465 para SSL, 587 para TLS)
        secure: true,               // true para SSL, false para TLS
        auth: {
            user: 'lucasveraz102000@gmail.com', // Seu e-mail Zoho
            pass: 'adminLucas10?',           // Sua senha ou senha de aplicativo
        },
    },
    DEV: {
        host: 'smtp.gmail.com',       // Servidor SMTP do Zoho
        port: 465,                  // Porta SMTP (465 para SSL, 587 para TLS)
        secure: true,               // true para SSL, false para TLS
        //tls: {rejectUnauthorized: false},
        auth: {
            user: 'lucasveraz102000@gmail.com', // Seu e-mail Zoho
            pass: 'plhjdbzfltdpgsqe',           // Sua senha ou senha de aplicativo
        },
    }
}
//  cdstatozghilfcdj',
//  tls: {rejectUnauthorized: false}