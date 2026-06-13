function novoCliente(fila){
    let nome = prompt('Digite o nome: ');
    fila.push(nome);
    return fila;
}

function atenderCliente(fila){
    console.log(`Cliente atendido: ${fila.shift()}`);
    return fila;
}

function menu(){
    let opcao = -1;
    let fila = [];
    while(opcao != 3){
        for(let i = 0; i < fila.length; i++){
            console.log(`${i+1}o ${fila[i]}`);
        }
        console.log('1 - Novo Cliente');
        console.log('2 - Atender Cliente');
        console.log('3 - Sair');
        opcao = prompt('Digite a opção: ');
        
        if(opcao == 1){
            fila = novoCliente(fila);
        }
        else if(opcao == 2){
            fila = atenderCliente(fila);
        }
        else if(opcao == 3){
            console.log('Saindo...');
        }
        else{
            console.log('Opção inválida');
        }
    }
}

menu();