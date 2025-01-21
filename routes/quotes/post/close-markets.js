function checkTime() {
    const now = new Date();
    const hour = now.getHours(); // Obtém a hora atual (0-23)
    const minute = now.getMinutes(); // Obtém os minutos atuais (0-59)
    const day = now.getDay(); // Obtém o dia da semana (0=Domingo, 1=Segunda, ..., 6=Sábado)

    // Verifica se é fim de semana (sábado ou domingo)
    if (day === 0 || day === 5) {
        return true;
    }
    // Verifica se está entre 00h00 e 06h00
    if (hour >= 0 && hour < 4) {
        return true;
    }
    // Para os outros horários (segunda a sexta), retorna false
    console.log(now)
    return false;
}
// Exemplo de uso

module.exports = checkTime;