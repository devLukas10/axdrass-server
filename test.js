const nodemailer = require('nodemailer');

// Configuração do transporte SMTP
const transporter = nodemailer.createTransport({
  host: 'smtp.zoho.com',       // Servidor SMTP do Zoho
  port: 465,                  // Porta SMTP (465 para SSL, 587 para TLS)
  secure: true,               // true para SSL, false para TLS
  auth: {
    user: 'lucasveraz102000@gmail.com', // Seu e-mail Zoho
    pass: 'adminLucas10?',           // Sua senha ou senha de aplicativo
  },
});

// Função para enviar e-mail
async function enviarEmail() {
  try {
    const info = await transporter.sendMail({
      from: 'inomarket@inomarket.online', // Remetente
      to: 'service.fr.lucas@gmail.com',           // Destinatário
      subject: 'Teste de E-mail com Zoho e Node.js', // Assunto
      text: 'Olá! Este é um teste de envio de e-mail usando Node.js e Zoho Mail.', // Texto do e-mail
      html: '<b>Olá!</b> Este é um teste de envio de e-mail usando Node.js e <strong>Zoho Mail</strong>.', // HTML opcional
    });

    console.log('E-mail enviado com sucesso:', info.messageId);
  } catch (error) {
    console.error('Erro ao enviar e-mail:', error);
  }
}

// Chamar a função para enviar o e-mail
enviarEmail();
