const timeFormated = (_time) => {
    const weekes = ['Dom.','Seg., Terc.', 'Qua.', 'Quin', 'Sex', 'Sáb'];
    const year = new Date(_time).getFullYear();
    const month = new Date(_time).getMonth();
    const day = new Date(year, month, 0).getDay();
    const hours = new Date(year, month, 0).getHours();
    const min = new Date(_time).getMinutes();
    const lastday = new Date(year, month + 1, 0).getDate();
    const now = new  Date();

    for (let i = 1; i <= lastday; i++){
        if (i === now.getDate() && month === now.getMonth() && year === now.getFullYear()){
            const result = `${weekes[day]}-${day}-${month}`;
            console.log(result)
            return result;
        }
    }
    
    
}
timeFormated(new Date().getTime())