//verificaçaõ de idade para compra de bebida alcoólica

const idade = 18
console.log(idade >= 18 ?  'Pode comprar bebida alcoólica'
: 'Não pode comprar bebida alcoólica')

//saudação de acordo com o horário

const hora = 5
if (hora >= 6 && hora < 12) {
    console.log('Bom dia!')
} else if (hora >= 12 && hora < 18) {
    console.log('Boa tarde!')
} else if (hora >= 18 && hora < 24) {
    console.log('Boa noite!')
} else if (hora >= 1 && hora < 6) {
    console.log('Boa madrugada!')
}

// Verificação de número positivo ou negativo
const numero = -5
if (numero > 0) {
    console.log('O número é positivo')
} else if (numero < 0) {
    console.log('O número é negativo')
}

// Converãp de nota em conceito
let nota = 7
if (nota >= 9 ) {
    console.log('A')
    } else if (nota >= 8) {
        console.log('B')
    } else if (nota >= 6) {
        console.log('C')
    } else if (nota >= 4) {
        console.log('D')
    } else if (nota >= 0) {
        console.log('E')
    }
//número par ou ímpar

const numero2 = 4
if (numero2 % 2 === 0) 
{
    console.log('O número é par')
} else {
    console.log('O número é ímpar')
}
// menu com swuitch case
const opcao = 2
switch (opcao) {
    case 1
        : console.log('Opção 1 selecionada')
    break
    case 2:
            console.log('Opção 2 selecionada')
    break
    case 3
        : console.log('Opção 3 selecionada')
    break
    default:
        console.log('Opção inválida')
    break
}

// validação de campo obrigatorio
const campo = ''
if (campo === '') {
    console.log('Campo obrigatório não preenchido')
    } else  {
        console.log('Campo preenchido com sucesso')
    }

// Verificação de senha segura

let senha = "abc123";
let senhaValida = true; // valor definido previamente

if (senhaValida) {
  console.log("Senha válida");
} else {
  console.log("Senha muito curta");
}

// compra com saldo

let saldoDisponivel = 100;
let valorCompra = 45;
if (valorCompra <= saldoDisponivel) {
    console.log("Compra realizada com sucesso");
} else {
    console.log("Saldo insuficiente para realizar a compra");
}

//validacao de formulario completp

let nome = "Ana";
let email = "ana@gmail.com";
let idade = 27;

let formularioValido = true; 
if (formularioValido) {
    console.log("Formulário válido.");
} else {
    console.log("Formulário inválido.");
}