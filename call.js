// HOF - Higher Order Function (Função de Alta Ordem) - Função que recebe outra função como parâmetro ou retorna uma função.    

function calcular (numero1, numero2, operacao) {
    return operacao(numero1, numero2);
}

function soma(num1, num2) {
    return num1 + num2;
}

function divisao(num1, num2) {
    return num1 / num2;
}

const resultadoSoma = calcular(3, 8, soma);
// soma é um callback, ou seja, uma função passada como parâmetro para outra função. 
console.log('Resultado da soma: ' + resultadoSoma);

const resultadoDivisao = calcular(10, 2, divisao);
// divisao é um callback, ou seja, uma função passada como parâmetro para outra função.
console.log('Resultado da divisão: ' + resultadoDivisao);