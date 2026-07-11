const pessoa = {
  nome: 'João',
  idade: 30,
  pets: ['cachorro', 'gato'],
  endereco: {
    rua: 'Rua A',
    numero: 123,
    cidade: 'São Paulo'
  }
};

for (const chave in pessoa) {
    console.log("chaves:", chave,)
    console.log("valor:", pessoa[chave]);
}

const chaves = Object.keys(pessoa);
console.log("Chaves do objeto:", chaves);

const entradas = Object.entries(pessoa);
console.log("Entradas do objeto:", entradas);