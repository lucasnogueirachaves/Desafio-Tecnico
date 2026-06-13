function adicionarJogador(nome, idade, posicao, pontuacao, time){
    let jogador = {
        nome : nome,
        idade : idade,
        posicao : posicao,
        pontuacao : pontuacao,
    }
    time.push(jogador);
}

function buscarPorPosicao(posicao, time){
    let jogadoresPosicao = [];
    for(let i = 0; i < time.length; i++){
        if(time[i].posicao.toLowerCase() == posicao.toLowerCase()){
            jogadoresPosicao.push(time[i]);
            console.log(time[i]);
        }
    }
    if(jogadoresPosicao.length == 0){
        console.log('Nenhum jogador dessa posição');
    }
    return jogadoresPosicao;
}

function listarTime(time){
    for(let i = 0; i < time.length; i++){
        console.log(`Nome: ${time[i].nome}, Idade: ${time[i].idade}, Posição: ${time[i].posicao}, Pontuação: ${time[i].pontuacao}`);
    }
}

function calcularPontuacaoMedia(time){
    if(time.length == 0){
        return 0;
    }
    let soma = 0;
    for(let i = 0; i < time.length; i++){
        soma += time[i].pontuacao;
    }
    return (soma / time.length);
}

let time = [];
let opcao = -1;

while(opcao != 5){
    console.log('1 - Adicionar jogador');
    console.log('2 - Buscar por posição');
    console.log('3 - Listar time');
    console.log('4 - Calcular pontuação média');
    console.log('5 - Sair');
    opcao = prompt('Digite a opção: ');
    if(opcao == 1){
        let nome = prompt('Digite o nome: ');
        let idade = Number(prompt('Digite a idade: '));
        let posicao = prompt('Digite a posição: ');
        let pontuacao = Number(prompt('Digite a pontuação: '));
        adicionarJogador(nome, idade, posicao, pontuacao, time);
    }
    else if(opcao == 2){
        let posicao = prompt('Digite a posição');
        buscarPorPosicao(posicao, time);
    }
    else if(opcao == 3){
        listarTime(time);
    }
    else if(opcao == 4){
        console.log(calcularPontuacaoMedia(time).toFixed(2));
    }
    else if(opcao == 5){
        console.log('Saindo...');
    }
    else{
        console.log('Opção inválida');
    }
}