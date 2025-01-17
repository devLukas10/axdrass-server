function emailConfirmTemplate({codes, username}){
    return `
         <div style="width: 100%;height: 100vh;display: block;
            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;"
        >   
        <div style="width: 100%;">
            <span style="color: var(--gray);font-weight: 500; font-size: 10pt; margin: 10px;">
                Olá ${username} 
            </span>
        </div>
        <br>
        <div style="width: 100%;background-color: #6464640e;">
            <br>
            <img src="./Untitled-2.jpg" alt="logo" style="max-width: 60px;
                max-height: 60px;border-radius: 50%; margin-left: 15px;"
            >
            <br><br>
            <h1 style="color: black; margin-left:15px; font-size: 20pt;">
                Em seguida, <br>
                confirme o seu <br>
                endereço de e-mail.
            </h1>
            <br><br>
            <p style="margin-left: 15px; color: black;text-align: left; width: 90%; font-weight: 500;
                font-size: 10pt;
            ">
                Obrigado por criar uma conta de Negociação <br> axdrass. Para continuarmos,
                terá primeiro de confirmar o seu endereço de e-mail <br> copiando o código de
                confirmação abaixo.
            </p>
            <h1 style="width: 85%;text-align: center;
                background-color: #436efa41;
                padding: 10px;margin-left: 15px;
                color: #0229a8;border-radius: 20px;"
            >
                ${codes}
            </h1>
            <br><br>
            <p style="margin-left: 15px;color: black; font-size: 10pt; font-weight: 500;">
                Se você não criou uma conta  axdrass <br>
                sinta-se à vontade para ignorar este e-mail. <br><br>
                Obrigado,<br>
                A equipe axdrass
            </p>
            <br>
            <hr>
            <p style="margin-left: 15px; color: black; width: 85%;font-size: 10pt; font-weight: 500;">
                Ajudas e contatos <br><br><br>
                +244 947 344 147 <br>
                +244 926 137 953 <br>
                <a href="email:" style="text-decoration: none; color:blue;">support@axdrass.com</a> <br><br><br>
                
                *As informações contidas neste e-mail são apenas informações gerais. 
                Qualquer conselho é apenas um conselho geral. Nem os seus objetivos
                pessoais, situação financeira ou necessidades foram levados 
                em consideração. Por conseguinte, deve considerar o grau de 
                adequação do aconselhamento (caso exista) a esses objetivos,
                situação financeira e necessidades, antes de dar seguimento ao 
                aconselhamento. <br><br>

                axdrass é um nome comercial 
                da empresa Inovetch Prestação de Serviços em Angola, 
                regulada pelo Guiché e licenciada para realizar um negócio de 
                serviços financeiros em Angola sob a Licença 
                de Serviços Financeiros Angolana Nº 55***.<br>
                como a Ino Market é uma corretora
                de valores mobiliários registrada regulada pela Financial 
                Services.
            </p>
            <br>
        </div>
    </div>
    `
}

module.exports = emailConfirmTemplate;