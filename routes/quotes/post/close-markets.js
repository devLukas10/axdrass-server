const { App } = require('../../../config/express.config');
function checkTime() {
    const now = new Date();
    const hour = now.getHours(); // Obtém a hora atual (0-23)
    const minute = now.getMinutes(); // Obtém os minutos atuais (0-59)

 // Verifica se é fim de semana (sábado ou domingo)
    // Verifica se está entre 22h00 e 22h05
    if (hour + 1 === 22 && minute >= 0 && minute <= 5) {
        return true;
    }


    // Verifica se está entre 00h00 e 06h00
    if (hour + 1 === 24 && minute >=0 && minute <= 15) {
        return true;
    }
    // Para os outros horários (segunda a sexta), retorna false
    return false;
}
// Exemplo de uso

module.exports = checkTime;