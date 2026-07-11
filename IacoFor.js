// Estrutura de repetição For

for (let contador = 1; contador <= 10; contador ++){
    console.log("Numero atual:" , contador)
}

for (let numero = -0; numero <= 15; numero ++){
    if (numero % 2 > 0) {
        console.log("Número ímpar encontrado:", numero)
    }
}

const palavra = "paralelepipípedo"

// palavra.length indica quantos caracteres tem na string
// palavra[0] acessa o primeiro caractere da string

for (let contador = 0; contador < palavra.length; contador ++){
    console.log(palavra[contador])
}
