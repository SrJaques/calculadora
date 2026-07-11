const readline = require('readline');

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

const IMC = {
    calcular: function(peso, altura) {
        return peso / (altura * altura);
    }
};

const perguntasIMC = [
    {
        texto: 'Qual é o seu peso em kg?',
        obterValor: function(resposta) {
            return parseFloat(resposta);
        }
    },
    {
        texto: 'Qual é a sua altura em metros?',
obterValor: function(resposta) {
    const temSeparadorDecimal = resposta.includes(',') || resposta.includes('.');
    const valorComPonto = resposta.replace(',', '.');
    let numero = parseFloat(valorComPonto);

    if (!temSeparadorDecimal) {
        numero = numero / 100;
    }

    return numero;
}
    }
];

const respostas = [];

function perguntar(indice) {
    if (indice >= perguntasIMC.length) {
        rl.close();
        calcularEExibirResultado();
        return;
    }

    rl.question(perguntasIMC[indice].texto + ' ', function(resposta) {
        const valor = perguntasIMC[indice].obterValor(resposta);

        if (isNaN(valor) || valor <= 0) {
            console.log('Valor inválido. Digite um número maior que zero.');
            rl.close();
            return;
        }

        respostas.push(valor);
        perguntar(indice + 1);
    });
}

function calcularEExibirResultado() {
    const peso = respostas[0];
    const altura = respostas[1];

    const resultadoIMC = IMC.calcular(peso, altura);

    let classificacaoIMC = '';

    if (resultadoIMC <= 18.5) {
        classificacaoIMC = 'Abaixo do peso';
    } else if (resultadoIMC < 25) {            // herda imc> 18.5
        classificacaoIMC = 'Peso normal';      
    } else if (resultadoIMC < 30) {            // herda imc> 25
        classificacaoIMC = 'Sobrepeso';        
    } else if (resultadoIMC < 35) {            // herda imc> 30
        classificacaoIMC = 'Obesidade grau 1'; 
    } else if (resultadoIMC < 40) {            // herda imc> 35
        classificacaoIMC = 'Obesidade grau 2'; 
    } else {
        classificacaoIMC = 'Obesidade grau 3'; // herda imc> 40
    }

    console.log('\nSeu IMC é: ' + resultadoIMC.toFixed(2));
    console.log('Classificação: ' + classificacaoIMC);
}

perguntar(0);