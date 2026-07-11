const numero = 0
const indefinido = undefined
const nulo = null
const textoVazio = ''

const nome = 'Vinny'

if (nome) {
    console.log('Olá, ' + nome + '!');
} else {
    console.log('Ainda não sei o seu nome!');
}

const idade = null

if (idade !== null && idade >= 18) {
    console.log('É maior de idade!')
} else if (idade !== null && idade >= 0 && idade < 18) {
    console.log('É menor de idade!')
}
