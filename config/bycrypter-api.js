const SHIFT = 794534414;
// Função para criptografar dados (encryption)
const encrypter = (input) => {
    // Converte o input para string JSON se for objeto ou array
    const inputString = typeof input === "object" ? JSON.stringify(input) : `${input}`;
    
    // Criptografa cada caractere da string com deslocamento (Cifra de César)
    let encrypted = "";
    for (let i = 0; i < inputString.length; i++) {
        const charCode = inputString.charCodeAt(i);
        const encryptedCharCode = charCode + SHIFT; // Aplica o deslocamento
        encrypted += String.fromCharCode(encryptedCharCode); // Converte de volta para caractere
    }
    return encrypted;
};
// Função para descriptografar dados (decryption)
const descrypter = (input) => {
    // Descriptografa cada caractere da string com deslocamento reverso
    let decrypted = "";
    for (let i = 0; i < input.length; i++) {
        const charCode = input.charCodeAt(i);
        const decryptedCharCode = charCode - SHIFT; // Aplica o deslocamento reverso
        decrypted += String.fromCharCode(decryptedCharCode); // Converte de volta para caractere
    }

    // Tenta converter a string descriptografada de volta para objeto ou array
    try {
        const parsed = JSON.parse(decrypted);
        return parsed; // Retorna o objeto ou array se a conversão for bem-sucedida
    } catch (e) {
        return decrypted; // Se não for JSON válido, retorna a string original
    }
};
// cripter
const encrypterWords = (input) => {
    // Se o input for um objeto, converta para string JSON
    const inputString = typeof input === "object" ? JSON.stringify(input) : input;
    const alfabet = _disctionary();
    const position = inputString.length;
    let results = "";
    
    for (let i = 0; i < inputString.length; i++) {
        const letter = inputString[i];
        if (letter === " ") {
            results = `${results} `;
        } else {
            for (let [key, value] of alfabet) {
                if (value === letter.toLowerCase()) {
                    if (position + key > alfabet.size) {
                        let controls = true;
                        let counter = 1;
                        while (controls) {
                            const newDict = new Map();
                            for (let [key2, value2] of alfabet) {
                                key2 = key2 + counter * alfabet.size;
                                newDict.set(key2, value2);
                            }
                            if (newDict.get(position + key) !== undefined) {
                                results = `${results}${newDict.get(position + key)}`;
                                controls = false;
                            }
                            counter += 1;
                        }
                    } else {
                        results = `${results}${alfabet.get(position + key)}`;
                    }
                }
            }
        }
    }
    return results;
};

// decripter
const descrypterWords = (input) => {
    // Se o input for um objeto, converta para string JSON
    const inputString = typeof input === "object" ? JSON.stringify(input) : input;
    const alfabet = _disctionary();
    const position = inputString.length;
    let results = "";
    
    for (let i = 0; i < inputString.length; i++) {
        const letter = inputString[i];
        if (letter === " ") {
            results = `${results} `;
        } else {
            for (let [key, value] of alfabet) {
                if (value === letter.toLowerCase()) {
                    if (key - position < 0) {
                        let maxCount = key - position + alfabet.size;
                        let controls = true;
                        let counter = 0;
                        let minCount = 0;
                        let disc = new Map();
                        while (controls) {
                            if (maxCount > 0) {
                                results = `${results}${alfabet.get(maxCount)}`;
                                controls = false;
                            } else {
                                minCount += alfabet.size;
                                for (let [keys, values] of alfabet) {
                                    keys = keys + counter * alfabet.size;
                                    disc.set(keys, values);
                                }

                                if (disc.get(maxCount + minCount) !== undefined) {
                                    results = `${results}${disc.get(maxCount + minCount)}`;
                                    controls = false;
                                }
                            }
                            counter += 1;
                        }
                    } else {
                        results = `${results}${alfabet.get(key - position)}`;
                    }
                }
            }
        }
    }

    // Se o resultado for uma string JSON, converta de volta para objeto
    try {
        return JSON.parse(results);
    } catch (e) {
        return results; // Se não for JSON válido, apenas retorne a string
    }
};
// Dicionário
const _disctionary = () => {
    const alfabet = new Map();
    const objs = [
        "a", "b", "c", "d", "e", "f", "g", "h", "i", "j", "k", "l", "m", "n", "o", "p", "q", "r", "s", "t",
        "u", "v", "w", "x", "y", "z",   // Letras minúsculas,
        "A", "B", "C", "D", "E", "F", "G", "H", "I", "J", "K", "L", "M", "N", "O", "P", "Q", "R", "S", "T", 
        "U", "V", "W", "X", "Y", "Z",   // Letras maiúsculas,
        "1", "2", "3", "4", "5", "6", "7", "8", "9", "0",   // Números
        "_", "@", "?", "!", "#", "$", "&", "£", "€",   // Símbolos e sinais
        "(", ")", "{", "}", "[", "]", "<", ">", ":", ";", "'", "\"", ",", ".", "-", "+", "*", "/", "=", "%", "^", "~", "`"  // Mais símbolos comuns
    ];
    
    objs.map((values, key) => (alfabet.set(key, values)));
    return alfabet;
};


module.exports = {
    encrypter,
    descrypter,
    encrypterWords,
    descrypterWords
}