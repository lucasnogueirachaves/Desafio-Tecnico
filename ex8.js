function analisarConsumo(aparelhos){
    let limiteConsumo = prompt('Digite o limite de consumo: ');
    let classificacoes = [];
    for(let i = 0; i < aparelhos.length; i++){
        if(aparelhos[i] < limiteConsumo){
            classificacoes.push('Econômico');
        }
        else if(aparelhos[i] == limiteConsumo){
            classificacoes.push('No Limite');
        }
        else{
            classificacoes.push('Acha que é sócio da Enel');
        }
        console.log(`Aparelho ${i+1}: ${classificacoes[i]}`);
    }
    return classificacoes;
}

