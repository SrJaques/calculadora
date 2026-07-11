// contar quantos numeros pares tem entre 0 e 5000

let totalNumerosPares = 0
let totalNumerosImpares = 0

for (let numero = -0; numero <= 5000; numero ++){
    if (numero % 2 > 0) {
        console.log("Número ímpar São:", numero)
        totalNumerosImpares++
    } else {
        console.log("Número par São:", numero)
        totalNumerosPares++
    }
}
console.log("Total de números pares encontrados:", totalNumerosPares)
console.log("Total de números ímpares encontrados:", totalNumerosImpares)
