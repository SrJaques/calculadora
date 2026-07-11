const pessoa = {
    nome: 'João',
    idade: 30,
    profissao: 'Engenheiro'
};

// console.log(pessoa.nome); // Acessando a propriedade 'nome' do objeto pessoa
// console.log(pessoa.idade); // Acessando a propriedade 'idade' do objeto pessoa
// console.log(pessoa.profissao); // Acessando a propriedade 'profissao' do objeto pessoa


const { nome, idade} = pessoa;

console.log(nome); // Acessando a propriedade 'nome' do objeto pessoa
console.log(idade); // Acessando a propriedade 'idade' do objeto pessoa

function saudacao ({pessoa}) {
    console.log(`Olá, ${pessoa.nome}!`);
}

saudacao({pessoa}); // Chamando a função saudacao e passando o objeto pessoa como argumento
