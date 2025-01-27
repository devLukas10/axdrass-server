const fs = require('fs');
const {BSON} = require('bson');
const path = require('path');
const backFile = "BACKUP";
// Função para escrever dados BSON em um arquivo usando streams
function create(dirname, filename, data) {
    const dirPath = path.resolve(dirname);
    const filePath = path.join(dirPath, `${filename}.txt`);
    const backupPath = path.join(dirPath, backFile + filename +'.txt');
    fs.mkdirSync(dirPath, { recursive: true });
    try {
        fs.writeFileSync(filePath, JSON.stringify(data.slice(-1), 2));  // Escrever no arquivo de forma síncrona
        fs.writeFileSync(backupPath, JSON.stringify(data, 2));  // Escrever no arquivo de forma síncrona backup
    } catch (err) {
        console.error('Erro ao salvar arquivo:', err);
    }
}
// function read all datas
function findAll(path, filename){
    try{
        const backupPath = fs.readFileSync(path + backFile + filename +'.txt');
        const streamingPath = fs.readFileSync(path + filename +'.txt');
        const backup = JSON.parse(backupPath);
        const file = JSON.parse(streamingPath);
        const series = [...backup, ...file];
        return series;
        
    }
    catch (err) { return []}
}
// finde one
function findOne(dir, filename){
    try{
        const file = fs.readFileSync(dir + filename + '.txt');
        const data = JSON.parse(file) 
        return [data[data.length - 1]];
    }
    catch (err){
        const backupPath = path.join(dir, backFile + filename +'.txt');
        let file = fs.readFileSync(backupPath);
        let data = JSON.parse(file);
        return [data[data.length - 1]];
    }
    
}
// Função para ler o arquivo de forma segura
const readFileSafe = (dir, filename, symbol) => {
    try {
        const data = fs.readFileSync(filename);
        const file = JSON.parse(data);
        return file;  // Tenta fazer o parse do conteúdo JSON
    } catch {
        const backupPath = path.join(dir, backFile + symbol +'.txt');
        let file = fs.readFileSync(backupPath);
        let data = JSON.parse(file);
        fs.writeFileSync(backupPath, JSON.stringify(data.slice(-1), 2));
        return [data[data.length - 1]];
    }
};
//
// Função para atualizar os dados
function updateOne(data, is = false) {
    const filename = path.join(data.path, data.s + '.txt');
    // Ler o arquivo de forma segura
    let series = readFileSafe(data.path, filename, data.s);
    let size = series.length - 1;
    // update array
    if (is === false){
        series[size] = {...series[size],
            high: Math.max(series[size].high, series[size].close),
            low: Math.min(series[size].low, series[size].close),
            close: data.close,
            volume: data.volume,
        }
        const jsonData = JSON.stringify(series, 2) // Formatar dados em JSON
        fs.writeFileSync(filename, jsonData);  // Escrever no arquivo de forma síncrona
    }
    else{
        series.push(data);
        const jsonData = JSON.stringify(series, 2) // Formatar dados em JSON
        fs.writeFileSync(filename, jsonData);  // Escrever no arquivo de forma síncrona
    }
    // Salvar os dados no arquivo   
}
//
function updateManySeries(path, filename){
    const manydatas = findAll(path, filename);
    create(path, filename, manydatas);
    console.log('saved...')
}

module.exports = {
    create,
    findAll,
    findOne,
    updateOne,
    updateManySeries
}