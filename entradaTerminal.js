const readline = require('readline');

const leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});



leitor.question('Qual seu nome? ', (name) => {
    console.log('Olá,', name);
    console.log('Bem-vindo à pain zone!');

    leitor.question('Por que você sacrifica? (money/family/dreams/luxyry) ', (resposta) => {
        
        let respostaLimpa = resposta.toLocaleLowerCase().trim();

        switch (resposta){
            case "money":
                console.log('A ambição é um belo motivador')
                break
            case "family":
                console.log('A força mais motivadora e pura')
                break
                const readline = require('readline');

const leitor = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Objeto que guarda a pontuação de cada perfil
const pontuacao = {
    autoaperfeicoador: 0,
    inseguroSocial: 0,
    ambiciosoSocial: 0
};

// Cada pergunta tem 3 opções (a, b, c), uma para cada perfil
const perguntas = [
    {
        texto: 'Nos fins de semana, você prefere:\n  a) Fazer um curso ou ler um livro novo\n  b) Ficar em casa, sem muitos compromissos\n  c) Organizar um encontro ou evento com pessoas',
        a: 'autoaperfeicoador',
        b: 'inseguroSocial',
        c: 'ambiciosoSocial'
    },
    {
        texto: '\nQuando você entra em uma festa cheia de gente desconhecida, você:\n  a) Observa e busca uma conversa que traga algum aprendizado\n  b) Sente desconforto e evita puxar assunto\n  c) Já começa a puxar conversa e criar conexões',
        a: 'autoaperfeicoador',
        b: 'inseguroSocial',
        c: 'ambiciosoSocial'
    },
    {
        texto: '\nSeu maior medo relacionado a pessoas é:\n  a) Estagnar e não evoluir\n  b) Ser julgado ou rejeitado\n  c) Perder uma oportunidade por falta de network',
        a: 'autoaperfeicoador',
        b: 'inseguroSocial',
        c: 'ambiciosoSocial'
    },
    {
        texto: '\nSe alguém te chama pra apresentar um projeto em público, você:\n  a) Aceita, mas prepara tudo com calma e estudo\n  b) Fica ansioso(a) e pensa em recusar\n  c) Aceita na hora, vendo isso como uma vitrine',
        a: 'autoaperfeicoador',
        b: 'inseguroSocial',
        c: 'ambiciosoSocial'
    },
    {
        texto: '\nO que mais te motiva a melhorar suas habilidades sociais?\n  a) Virar uma versão melhor de mim mesmo(a)\n  b) Parar de sentir medo ao conversar\n  c) Ter mais oportunidades e influência',
        a: 'autoaperfeicoador',
        b: 'inseguroSocial',
        c: 'ambiciosoSocial'
    },
    {
        texto: '\nEm um grupo de trabalho, você costuma:\n  a) Sugerir métodos novos e técnicas aprendidas\n  b) Preferir ficar mais em segundo plano\n  c) Assumir a liderança da conversa',
        a: 'autoaperfeicoador',
        b: 'inseguroSocial',
        c: 'ambiciosoSocial'
    }
];

// Textos finais de cada perfil, baseados nas características que você definiu
const perfis = {
    autoaperfeicoador: {
        titulo: 'O Autoaperfeiçoador',
        descricao: 'Seu objetivo é melhorar continuamente e se tornar mais confiante. Você gosta de aprender, aplicar técnicas e busca crescimento pessoal e profissional.\nMotivação principal: "Quero ser uma versão melhor de mim."'
    },
    inseguroSocial: {
        titulo: 'O Inseguro Social',
        descricao: 'Seu objetivo é reduzir a ansiedade e se sentir confortável com outras pessoas. Você busca técnicas práticas para ganhar confiança e lidar com a timidez.\nMotivação principal: "Quero parar de sentir medo ao conversar."'
    },
    ambiciosoSocial: {
        titulo: 'O Ambicioso Social',
        descricao: 'Seu objetivo é aumentar influência, liderança e resultados profissionais. Você enxerga as habilidades sociais como vantagem competitiva.\nMotivação principal: "Quanto melhor eu me comunicar, mais oportunidades terei."'
    }
};

// Função recursiva que faz uma pergunta por vez
function fazerPergunta(indice) {
    // Condição de parada: quando não há mais perguntas, mostra o resultado
    if (indice >= perguntas.length) {
        mostrarResultado();
        leitor.close();
        return;
    }

    const perguntaAtual = perguntas[indice];

    leitor.question(perguntaAtual.texto + '\n> ', (resposta) => {
        const respostaLimpa = resposta.toLocaleLowerCase().trim();

        switch (respostaLimpa) {
            case 'a':
                pontuacao[perguntaAtual.a]++;
                break;
            case 'b':
                pontuacao[perguntaAtual.b]++;
                break;
            case 'c':
                pontuacao[perguntaAtual.c]++;
                break;
            default:
                console.log('Resposta inválida, considerando como não pontuada.');
        }

        // Chama a próxima pergunta (recursão)
        fazerPergunta(indice + 1);
    });
}

function mostrarResultado() {
    // Descobre qual perfil teve a maior pontuação
    let perfilVencedor = 'autoaperfeicoador';
    let maiorPontos = pontuacao.autoaperfeicoador;

    for (const perfil in pontuacao) {
        if (pontuacao[perfil] > maiorPontos) {
            maiorPontos = pontuacao[perfil];
            perfilVencedor = perfil;
        }
    }

    console.log('\n===== RESULTADO =====');
    console.log(`Pontuação -> Autoaperfeiçoador: ${pontuacao.autoaperfeicoador} | Inseguro Social: ${pontuacao.inseguroSocial} | Ambicioso Social: ${pontuacao.ambiciosoSocial}`);
    console.log(`\nSeu perfil é: ${perfis[perfilVencedor].titulo}`);
    console.log(perfis[perfilVencedor].descricao);
}

// Início do quiz
leitor.question('Qual seu nome? ', (nome) => {
    console.log(`Olá, ${nome}!`);
    console.log('Vamos descobrir qual é o seu perfil de desenvolvimento pessoal.\n');
    fazerPergunta(0);
});
            case "dreams": 
                console.log('A sua determinação irá te trazer o que quer')
                break
            case "luxury": 
                console.log ('A o que deseja pode ser sua ruina')
                break
            default:
                console.log('tente responder com : money, family, dreams or lucury ');
        }
        
        leitor.close();
    });
});