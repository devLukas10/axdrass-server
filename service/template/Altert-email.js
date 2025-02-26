function AlertAccounts1({username}){
    return `
        <div style="width: 100%;height: 100vh;
        font-family:Arial, Helvetica, sans-serif; "
    >   
        <!-- -->
        <div style="width: 100%; height: 250px; background-color: #ffd900;">
            <br> 
            <h1 style="color: #000; font-size: 28pt; width: 100%;text-align: center; font-weight: 500;">axdrass</h1>
            <h1 style="color: #000; font-size: 11pt; width: 100%;text-align: center; font-weight: 500;">
                <a href="#" style="padding: 10px;text-decoration: none; color: #000; border: 1px solid #000;">CLIENTE LOGIN</a>
            </h1>
        </div>
        <div style="width: 100%;align-items: center; background-color: #fcfbee; padding: 20px;">
            <div style="width: 78%;padding: 20px; border-radius: 10px; background-color: #ffffff; transform: translateY(-75px);">
                <h1 style="font-size: 18pt;">Você quer alterar o <br>e-mail da <br> sua conta ?</h1> <br>
                <span style="font-size: 10pt;">Olá ${username},</span>
                <br> <br> <br>
                <p style="text-align: left; width: 90%;font-size: 10pt;"
                >
                    Detectamos uma tentativa de <br>
                    criação de uma nova conta com este <br>
                    endereço de e-mail, e este endereço de e-mail já possui uma conta. <br><br>
                    Para criar uma nova conta use um novo endereço de e-mail.
                    <br> <br> <br>

                    Se você não realizou esta atividade,<br>
                    sinta-se à vontade para ignorar <br> este e-mail. <br><br>
                    Obrigado,<br>
                </p>
                <br>
            </div>
            <!-- -->
            <div style="width: 78%; padding: 20px; background-color: #fcea85;transform: translateY(-90px); border-radius: 10px;">
                <h1 style="font-size: 15pt;">Tem alguma questão?</h1>
                <p style="text-align: left; width: 90%;font-size: 10pt;">
                    Estamos aqui para ajudar por 12 por dia, 6 dias por semanas.
                    Podes inicial <a href="#" style="text-decoration: none; color: #006eff;">uma conversa no nosso chat,</a> ou por e-mail
                    <a href="#" style="text-decoration: none; color: #006eff;">help@axdrass.pro</a>
                </p>
            </div>
            <div style="width: 78%;padding: 20px; background-color: #ffffff00; transform: translateY(-90px);">
                <h1 style="font-size: 15pt;">Links úteis</h1> <br>
                <li style="text-align: left;font-size: 10pt;">Confira nossas ideias de troca no
                    <a href="#" style="text-decoration: none; color: #006eff;">Instagram</a>
                </li> <br>
                <li style="text-align: left;font-size: 10pt;">Encontre os próximos eventos que movimentam o mercado com nosso
                    <a href="#" style="text-decoration: none; color: #006eff;">Calendário Econômico</a>
                </li> <br>
                <li style="text-align: left;font-size: 10pt;">Calcule a margem necessária, tamanhos de posição, swaps, 
                    alavancagem e muito mais em nossas
                    <a href="#" style="text-decoration: none; color: #006eff;"> Calculadoras Rápidas</a>
                </li> <br>
                <li style="text-align: left;font-size: 10pt;">	Veja o nosso histórico e os nossos spreads ao vivo para qualquer ativo com a nossa
                    <a href="#" style="text-decoration: none; color: #006eff;"> Ferramenta de Spreads</a>
                </li> <br>
            </div>
            <div style="width: 78%; padding: 20px; background-color: #ffffff;transform: translateY(-100px); border-radius: 10px;">
                <h1 style="font-size: 15pt;">Apoio</h1>
                <p style="text-align: left; width: 90%;font-size: 10pt;">
                    Estamos trabalhando sem parar para responder a quaisquer perguntas que você possa ter
                </p>
                <li style="text-align: left;font-size: 10pt;">	Encontre respostas em nossa
                    <a href="#" style="text-decoration: none; color: #006eff;">página de perguntas frequentes</a>
                </li> <br>
                <li style="text-align: left;font-size: 10pt;">Envie uma solicitação de suporte em
                    <a href="#" style="text-decoration: none; color: #006eff;">help@axdrass.pro</a>
                </li> <br>
                <li style="text-align: left;font-size: 10pt;">Calcule a margem necessária, tamanhos de posição, swaps, 
                    alavancagem e muito mais em nossas
                    <a href="#" style="text-decoration: none; color: #006eff;"> Calculadoras Rápidas</a>
                </li> <br>
                <li style="text-align: left;font-size: 10pt;">
                    <a href="#" style="text-decoration: none; color: #006eff;">Inicie um chat ao vivo em nosso site,</a>
                    Veja o nossoestamos disponíveis 24 horas por dia, 7 dias por semana
                </li> <br> <br> <br>
                <hr> <br>
                <p style="text-align: left; width: 90%;font-size: 10pt;">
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
                    como a axdrass é uma corretora
                    de valores mobiliários registrada regulada pela Financial 
                    Services.
                </p>
                <br>
            </div>
        </div>
    </div>
    `
}
//
function UpdatePassemailCheck({username, codes}){
    return `
    <div style="width: 100%;height: 100vh;display: block;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;"
    >
        <div style="width: 100%;">
            <span style="color: var(--gray);font-weight: 500; font-size: 10pt; margin: 10px;">
                Olá ${username},
            </span>
        </div>
        <br>
        <div style="width: 100%;background-color: #6464640e;">
            <br>
            <img src="./Untitled-2.jpg" alt="logo" style="max-width: 60px;
                max-height: 60px;border-radius: 50%;margin-left: 15px;"
            >
            <br>
            <h1 style="color: black; margin-left: 15px; font-size: 20pt;">
                Por favor confirma <br>
                que queres alterar a <br>
                palavra passe na sua <br>
                conta axdrass
            </h1>
            <p style="margin-left: 15px; color: black;text-align: left; 
                width: 90%; font-weight: 500;font-size: 10pt;"
            >
                Detectamos uma tentativa de <br>
                alteração de palavra passe na sua conta axdrass,
                por favor, confirma a sua identidade utilizando o código abaixo.
            </p>
            <h1 style="width: 85%;text-align: center;
                background-color: #436efa41;
                padding: 10px;margin-left: 15px;
                color: #0229a8;border-radius: 20px;"
            >
                ${codes}
            </h1>
            <p style="margin-left: 15px;color: black; font-size: 10pt; font-weight: 500;">
                Se você não criou uma conta  axdrass <br>
                sinta-se à vontade para ignorar este e-mail. <br><br>
                Obrigado,<br>
                A equipe axdrass.
            </p>
            <br>
            <hr>
            <p style="margin-left: 15px; color: black; width: 85%;font-size: 10pt;font-weight: 500;">
                Ajudas e contatos <br><br><br>
                +244 947 344 147 <br>
                +244 926 137 953 <br>
                <a href="email:" style="text-decoration: none; color:#598ee9;">support@axdrass.com</a> <br><br><br>
                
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
                como a axdrass é uma corretora
                de valores mobiliários registrada regulada pela Financial 
                Services.
            </p>
            <br>
        </div>
    </div>
    
    `
}
//
function passwordUpdatedSucess({username}){
    return `
        <div style="width: 100%;height: 100vh;display: block;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;"
    >
        <div style="width: 100%;">
            <span style="color: var(--gray);font-weight: 500; font-size: 10pt; margin: 10px;">
                Olá ${username},
            </span>
        </div>
        <br>
        <div style="width: 100%;background-color: #6464640e;">
            <br>
            <img src="./Untitled-2.jpg" alt="logo" style="max-width: 60px;
                max-height: 60px;border-radius: 50%;margin-left: 15px;"
            >
            <br>
            <h1 style="color: black; margin-left: 15px; font-size: 20pt;">
                A palavra passe <br>
                da sua conta axdrass <br>
                foi atualizado.
            </h1>
            <p style="margin-left: 15px; color: black;text-align: left; 
                width: 90%; font-weight: 500;font-size: 10pt;"
            >
                Na próxima vez que você fizer login, <br>
                certifique-se de usar sua nova palavra passe.
            </p>
            <p style="margin-left: 15px;color: black; font-size: 10pt; font-weight: 500;">
               Não fez essa alteração? <br>
               Entre em contato com o suporte.
            </p>
            <br>
            <p style="margin-left: 15px;color: black; font-size: 10pt; font-weight: 500;">
                Se você não criou uma conta  axdrass <br>
                sinta-se à vontade para ignorar este e-mail. <br><br>
                Obrigado,<br>
                A equipe axdrass.
            </p>
            <br>
            <hr>
            <p style="margin-left: 15px; color: black; width: 85%;font-size: 10pt;font-weight: 500;">
                Ajudas e contatos <br><br><br>
                +244 947 344 147 <br>
                +244 926 137 953 <br>
                <a href="email:" style="text-decoration: none; color:#598ee9;">support@axdrass.com</a> <br><br><br>
                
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
                como a axdrass é uma corretora
                de valores mobiliários registrada regulada pela Financial 
                Services.
            </p>
            <br>
        </div>
    </div>    
    `
}
//
function EmailDepositFounded(username, amount, name, login){
   return `
    <div style="width: 100%;height: 100vh;display: block;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;"
    >
        <div style="width: 100%;">
            <span style="color: var(--gray);font-weight: 500; font-size: 10pt; margin: 10px;">
                Olá ${username},
            </span>
        </div>
        <br>
        <div style="width: 100%;background-color: #64646404;">
            <br>
            <img src="./Untitled-2.jpg" alt="logo" style="max-width: 60px;
                max-height: 60px;border-radius: 50%;margin-left: 15px;"
            >
            <br>
            <h1 style="color: black; margin-left: 15px; font-size: 20pt;">
                Seus fundos estão <br>
                prontos  para negociação
            </h1>
            <p style="margin-left: 15px; color: black;text-align: left; 
                width: 90%; font-weight: 500;font-size: 10pt;"
            >
                Seus fundos foram depositados e agora estão prontos para serem negociados em sua conta.
            </p>
            
            <div style="margin-left: 15px; background-color: #ebf0f9;width: 90%;border-radius: 10px; padding: 2px;">
                <div style="display: flex;align-items: center;">
                    <span style="color: #808b9e; width: 150px; font-size: 9pt; padding: 15px;">Depósito:</span>
                    <h1 style="font-size: 10pt; background-color: #fff; padding: 15px; width: 100%; margin: 2px;">
                        ${parseFloat(amount).toFixed(2)} AOA
                    </h1>
                </div>
                <div style="display: flex;align-items: center;">
                    <span style="color: #808b9e; width: 150px; font-size: 9pt; padding: 15px;">Conta:</span>
                    <h1 style="font-size: 10pt; background-color: #fff; padding: 15px; width: 100%; margin: 2px;">
                        ${name}
                    </h1>
                </div>
                <div style="display: flex;align-items: center; ">
                    <span style="color: #808b9e;  width: 150px; font-size: 9pt; padding: 15px;">Conecte-se</span>
                    <h1 style="font-size: 10pt; background-color: #fff; padding: 15px; width: 100%; margin: 2px;">
                        ${login}
                    </h1>
                </div>
            </div>

            <p style="margin-left: 15px; color: black; width: 82%;font-size: 10pt;font-weight: 500;
                background-color: #ebf0f9;padding: 15px; border-radius: 10px;"
            >
                <b style="font-size: 18pt; color: #598ee9;">Tem alguma pergunta?</b> <br><br>
                Estamos aqui para ajudar 24 horas por dia, 7 dias por semana.
                Você pode  enviar um e-mail para 
                <a href="email:" style="text-decoration: none; color:#598ee9;">support@axdrass.com</a> 
            </p>

            <br>
            <hr>
            <p style="margin-left: 15px; color: black; width: 85%;font-size: 10pt;font-weight: 500;">
                Ajudas e contatos <br><br><br>
                +244 947 344 147 <br>
                +244 926 137 953 <br>
                <a href="email:" style="text-decoration: none; color:#598ee9;">support@axdrass.com</a> <br><br><br>
                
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
                como a axdrass é uma corretora
                de valores mobiliários registrada regulada pela Financial 
                Services.
            </p>
            <br>
        </div>
    </div>
   `
}
function EmailVerifyWithdraws(data){
    return `
    <div style="width: 100%;height: 100vh;display: block;
        font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;"
    >
        <div style="width: 100%;">
            <span style="color: var(--gray);font-weight: 500; font-size: 10pt; margin: 10px;">
                Olá ${data.username},
            </span>
        </div>
        <br>
        <div style="width: 100%;background-color: #64646404;">
            <br>
            <img src="./Untitled-2.jpg" alt="logo" style="max-width: 60px;
                max-height: 60px;border-radius: 50%;margin-left: 15px;"
            >
            <br>
            <h1 style="color: black; margin-left: 15px; font-size: 20pt;">
                Confirma a sua <br>
                retira
            </h1>
            <p style="margin-left: 15px; color: black;text-align: left; 
                width: 90%; font-weight: 500;font-size: 10pt;"
            >
               Recebemos a sua solicitação de retirada. <br><br>
               <b>
                    Por segurança, antes de <br>
                    processarmos, precisamos que você <br>
                    aprove está retirada, utilizando o <br>
                    código de segurança abaixo.
               </b>
               <br><br>
               Sua retirada:
            </p>
            <div style="margin-left: 15px; background-color: #ebf0f9;width: 90%;border-radius: 10px; padding: 2px;">
                <div style="display: flex;align-items: center;">
                    <span style="color: #808b9e; width: 150px; font-size: 9pt; padding: 15px;">Montante:</span>
                    <h1 style="font-size: 10pt; background-color: #fff; padding: 15px; width: 100%; margin: 2px;">
                        ${parseFloat(data.amount).toFixed(2)} AOA
                    </h1>
                </div>
                <div style="display: flex;align-items: center;">
                    <span style="color: #808b9e; width: 150px; font-size: 9pt; padding: 15px;">Conta:</span>
                    <h1 style="font-size: 10pt; background-color: #fff; padding: 15px; width: 100%; margin: 2px;">
                        ${data.name}
                    </h1>
                </div>
                <div style="display: flex;align-items: center; ">
                    <span style="color: #808b9e;  width: 150px; font-size: 9pt; padding: 15px;">Metódos</span>
                    <h1 style="font-size: 10pt; background-color: #fff; padding: 15px; width: 100%; margin: 2px;">
                        ${data.method}
                    </h1>
                </div>
                <div style="display: flex;align-items: center; ">
                    <span style="color: #808b9e;  width: 150px; font-size: 9pt; padding: 15px;">Titular</span>
                    <h1 style="font-size: 10pt; background-color: #fff; padding: 15px; width: 100%; margin: 2px;">
                        ${data.user}
                    </h1>
                </div>
                <div style="display: flex;align-items: center; ">
                    <span style="color: #808b9e;  width: 150px; font-size: 9pt; padding: 15px;">IBAN, Número</span>
                    <h1 style="font-size: 10pt; background-color: #fff; padding: 15px; width: 100%; margin: 2px;">
                        ${data.nib}
                    </h1>
                </div>
            </div> <br>
            <h1 style="width: 85%;text-align: center;
                background-color: #ebf0f9;
                padding: 10px;margin-left: 15px;
                color: #0b42f6;border-radius: 10px;"
            >
                ${data.codes}
            </h1>
            <br>
            <p style="margin-left: 15px; color: black;text-align: left; 
                width: 90%; font-weight: 500;font-size: 10pt;"
            >
                Se você não fez essa solicitação. <br>
                entre em contato conosco <br>
                imediatamente para que possamos <br>
                tomar medidas para proteger a sua conta.
            </p>
            <br>
            <p style="margin-left: 15px; color: black; width: 82%;font-size: 10pt;font-weight: 500;
                background-color: #ebf0f9;padding: 15px; border-radius: 10px;"
            >
                <b style="font-size: 18pt; color: #598ee9;">Tem alguma pergunta?</b> <br><br>
                Estamos aqui para ajudar 24 horas por dia, 7 dias por semana.
                Você pode  enviar um e-mail para 
                <a href="email:" style="text-decoration: none; color:#598ee9;">support@axdrass.com</a> 
            </p>

            <br>
            <hr>
            <p style="margin-left: 15px; color: black; width: 85%;font-size: 10pt;font-weight: 500;">
                Ajudas e contatos <br><br><br>
                +244 947 344 147 <br>
                +244 926 137 953 <br>
                <a href="email:" style="text-decoration: none; color:#598ee9;">support@axdrass.com</a> <br><br><br>
                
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
                como a axdrass é uma corretora
                de valores mobiliários registrada regulada pela Financial 
                Services.
            </p>
            <br>
        </div>
    </div>
    `
 }




module.exports = {
    AlertAccounts1,
    UpdatePassemailCheck,
    passwordUpdatedSucess,
    EmailDepositFounded,
    EmailVerifyWithdraws
}