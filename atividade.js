// 1. Mensagem de boas-vindas 

let nome = 'Lucas' // sempre que definir o nome precisa ter ''

console.log('Olá ', nome, 'Seja bem-vindo ao curso de JavaScript')


// 2. Cálculo de idade 

let anoAtual = 2026;

let anoNascimento = 1999;

let idade = anoAtual - anoNascimento

console.log('Você tem ' + idade + ' anos')
//

// 3. Mensagem de localização 
let cidade = 'São Paulo';

let estado = 'SP';

let pais = 'Brasil';

console.log('Você está em ' , cidade , '-' , estado , ',' , pais , '.' ) 
// para na menssagem sair bonito tem que ter esse + ou , para poder ter a separação e contar como se fosse espaço e usar as regras de portugues

// 4. Tipo da variável 
let temCarteira = true
console.log(typeof temCarteira); //imprime : boolean

// 5. Simulação bancária simples 

let saldo = 0; // Saldo inicial 
saldo += 200; // Deposito
saldo -= 50; // saque

console.log('Saldo final:' + saldo)

// 6. Média de notas 

let matematica = 8 
let portugues = 7
let ciencia = 9
let media = (matematica + portugues + ciencia ) /3

console.log('Media final:' + media);

// 7. Reajuste de salário 

let salario = 3000;
let novoSlario = salario * 1.10; //aumento de 10%
console.log('Após um aumento de 10%, o novo salario é R$' + novoSlario.toFixed(2));

// 8. Contador de cliques
let cliques = 0;
cliques++;
cliques++;
cliques++;
console.log('O botão foi clicado ' + cliques + 'vezes')

// 9. Constantes não podem ser alteradas 
let mensagem = 'o número é';
let numero = 42;
let combinado = mensagem + numero;

console.log(combinado); // o número é 42
console.log(typeof combinado); // strig