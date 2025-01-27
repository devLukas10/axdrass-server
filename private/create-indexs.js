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
        //const jsonData = BSON.serialize({datas: data.slice(-1)});  // Formatar dados em JSON
        //const jsonBackup = BSON.serialize({datas: data});
        fs.writeFileSync(filePath, JSON.stringify(jsonData, 2));  // Escrever no arquivo de forma síncrona
        fs.writeFileSync(backupPath, JSON.stringify(jsonBackup, 2));  // Escrever no arquivo de forma síncrona backup
    } catch (err) {
        console.error('Erro ao salvar arquivo:', err);
    }
}
// function read all datas
function findAll(path, filename){
    try{
        const backupPath = fs.readFileSync(path + backFile + filename +'.bson');
        const backupdatas =  BSON.deserialize(backupPath);
        const streamingPath = fs.readFileSync(path + filename +'.bson');
        const streamingDatas = BSON.deserialize(streamingPath);
        const series = [...backupdatas.datas, ...streamingDatas.datas];
        return series;
        
    }
    catch (err) { return []}
}
// finde one
function findOne(dir, filename){
    const file = fs.readFileSync(dir +'/'+ filename+'.bson');
    const result = BSON.deserialize(file);
    const datas = result.datas ;
    return [datas[datas.length - 1]];
}
//
// Função para ler o arquivo de forma segura
const readFileSafe = (filename) => {
    try {
        const data = fs.readFileSync(filename);
        const file = BSON.deserialize(data)
        return file.datas;  // Tenta fazer o parse do conteúdo JSON
    } catch (err) {
        console.error('Erro ao ler ou parsear o arquivo:', err);
        return [];  // Retorna um array vazio em caso de erro
    }
};
//
// Função para atualizar os dados
function updateOne(data, is = false) {
    const filename = path.join(data.path, data.s + '.bson');
    // Ler o arquivo de forma segura
    let series = readFileSafe(filename);
    let size = series.length - 1;
    // update array
    if (is === false){
        series[size] = {...series[size],
            high: Math.max(series[size].high, series[size].close),
            low: Math.min(series[size].low, series[size].close),
            close: data.close,
            volume: data.volume,
        }
        const jsonData = BSON.serialize({datas: series});  // Formatar dados em JSON
        fs.writeFileSync(filename, jsonData);  // Escrever no arquivo de forma síncrona
    }
    else{
        series.push(data);
        const jsonData = BSON.serialize({datas: series});  // Formatar dados em JSON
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