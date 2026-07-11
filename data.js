const agora = new Date();

console.log(agora)

console.log("Ano", agora.getFullYear())
console.log("Mês", agora.getMonth())
console.log("Dia", agora.getDate())
console.log("Hora", agora.getHours())
console.log("Minutos", agora.getMinutes())
console.log("Segundos", agora.getSeconds())

const nascimento = new Date(1990, 5, 15); // Ano, Mês (0-11), Dia
console.log("Data de nascimento:", nascimento)

console.log("Data form4atada(BR):", nascimento.toLocaleDateString('pt-BR'))