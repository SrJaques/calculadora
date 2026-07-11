const frutas = ['banana', 'maçã', 'laranja', 'uva'];

const maisfrutas = ['abacaxi', 'manga', 'kiwi'];

const clone = [...frutas]

frutas.push("manga");

console.log(clone);
console.log(frutas);
console.log(maisfrutas);    

const [primeira, segunda, ...todasAsFrutas] = frutas;

console.log(primeira);
console.log(segunda);
console.log(todasAsFrutas);
