//1. Contador de 1 a 10
for (let i = 1; i <= 10; i++) {
    console.log(i);
}

//Soma de 1 a 100//Subtração de 100 a 0
let soma = 0;
for (let i = 1; i <= 100; i++){
 soma += i;   
} console.log("A soma de 1 a 100 é:", soma);
 
let subtracao = 100;
for (let i = 99; i >= 0; i--){
    subtracao -= i;

    if (i === 0) {
        console.log("chegou no 0");
    }

} console.log("A subtração de 100 a 0 é:", subtracao);

let multiplicacao = 1;
for (let i = 1; i <= 100; i++){
    multiplicacao *= i;
} console.log("A multiplicação de 1 a 100 é:", multiplicacao);

//3. Tabuada personalizada
let numeroTabuada = 8;
for (let i = 1; i <= 10; i++){
    console.log(`${numeroTabuada} x ${i} = ${numeroTabuada * i}`);
}
//Contagem regressiva
let contagemTempo = 10;
while (contagemTempo >= 0){
    console.log(contagemTempo);
    contagemTempo--;
} console.log('fim');

//5. Receber números até digitar 0
let numeroDigitado;
let quantidade = 0;
let repeticoes = 0;

do {
if (repeticoes === 0 ){
        numeroDigitado = 5
} else if (repeticoes === 1) {
        numeroDigitado = 10
} else {
        numeroDigitado = 15
} 
    if (numeroDigitado !== 0) {
        quantidade++;
} 
 repeticoes++;
} while (numeroDigitado !== 0);
console.log("Total de numeros digitados (excluindo o 0):", quantidade);

//// 6. Jogo do número secreto 

let numeroSecreto = 7;

for (let tentativa = 1; tentativa <= 3; tentativa++) {
  let numeroTentado;

  if (tentativa === 1) {
    numeroTentado = 3;
  } else if (tentativa === 2) {
    numeroTentado = 5;
  } else {
    numeroTentado = 7;
  }

  if (numeroTentado === numeroSecreto) {
    console.log("Acertou!");
  } else {
    console.log("Tente novamente");
  }
}

// 7. Idade ao longo dos anos 

let anoNascimento = 2000; 

let anoAtual = 2025; 

for (let ano = anoNascimento; ano <= anoAtual; ano++) { 

console.log("Em " + ano + " você tinha " + (ano - anoNascimento) + " anos."); 

} 
// 8. Listando números pares entre 1 e 50 

for (let i = 1; i <= 50; i++) { 

if (i % 2 === 0) { 

console.log(i); 

} 

} 
let multiplosDe3 = 0; 

for (let i = 1; i <= 100; i++) { 

if (i % 3 === 0) { 

multiplosDe3++; 

} 

} 

console.log("Números entre 1 e 100 divisíveis por 3: " + multiplosDe3); 

// 10. Menu com repetição 

let opcao;
let passo = 0;

do {
  // simulação da escolha do usuário
  if (passo === 0) {
    opcao = 1;
  } else if (passo === 1) {
    opcao = 2;
  } else {
    opcao = 3;
  }

  if (opcao === 1) {
    console.log("Ver saldo");
  } else if (opcao === 2) {
    console.log("Fazer depósito");
  } else if (opcao === 3) {
    console.log("Sair");
  }

  passo++;
} while (opcao !== 3);



let nota = 9

if (nota >= 9) {
    console.log('A')
} else if (nota >= 8) {
    console.log('B')
} else if (nota >= 5) {
    console.log('C')
} else if (nota >= 3) {
    console.log('D')
} else if (nota >= 0) {
    console.log('E')
}
//Exercício 2 – Saudação de acordo com a hora (múltiplas faixas)

const hora = 6

if (hora >= 6 && hora < 12) {
    console.log('Bom dia!')
} else if (hora >= 12 && hora < 18) {
    console.log('Boa tarde!')
} else {
    console.log('Boa noite!')
}

//Exercício 3 – Par ou Ímpar com operador ternário
const numero = 5
const resultado = numero % 2 === 0 ? 'Par' : 'Ímpar'
console.log(resultado)

//Exercício 4 – Menu usando switch-case

const opcao = 5
switch (opcao) {
    case 1:
        console.log('opção 1 selecionada')
        break
    case 2:
        console.log('opção 2 selecionada')
        break
    case 3:
        console.log('opção 3 selecionada')
        break
    case 4:
        console.log('opção 4 selecionada')
        break
    case 5:
        console.log('opção 5 selecionada')
        break
    default:
        console.log('opção inválida')
}

// calculadores completa

num1= 10
num2= 5
operacao= '+'

switch (operacao) {
    case '+':
        console.log(num1 + num2)
        break
    case '-':
        console.log(num1 - num2)
        break
    case '*':
        console.log(num1 * num2)
        break
    case '/':
        console.log(num1 / num2)
        break
    default:
        console.log('Operação inválida')
}

// colado aqui
let nota = 9

if (nota >= 9) {
    console.log('A')
} else if (nota >= 8) {
    console.log('B')
} else if (nota >= 5) {
    console.log('C')
} else if (nota >= 3) {
    console.log('D')
} else if (nota >= 0) {
    console.log('E')
}
//Exercício 2 – Saudação de acordo com a hora (múltiplas faixas)

const hora = 6

if (hora >= 6 && hora < 12) {
    console.log('Bom dia!')
} else if (hora >= 12 && hora < 18) {
    console.log('Boa tarde!')
} else {
    console.log('Boa noite!')
}

//Exercício 3 – Par ou Ímpar com operador ternário
const numero = 5
const resultado = numero % 2 === 0 ? 'Par' : 'Ímpar'
console.log(resultado)

//Exercício 4 – Menu usando switch-case

const opcao = 5
switch (opcao) {
    case 1:
        console.log('opção 1 selecionada')
        break
    case 2:
        console.log('opção 2 selecionada')
        break
    case 3:
        console.log('opção 3 selecionada')
        break
    case 4:
        console.log('opção 4 selecionada')
        break
    case 5:
        console.log('opção 5 selecionada')
        break
    default:
        console.log('opção inválida')
}

// calculadores completa

num1= 10
num2= 5
operacao= '+'

switch (operacao) {
    case '+':
        console.log(num1 + num2)
        break
    case '-':
        console.log(num1 - num2)
        break
    case '*':
        console.log(num1 * num2)
        break
    case '/':
        console.log(num1 / num2)
        break
    default:
        console.log('Operação inválida')
}