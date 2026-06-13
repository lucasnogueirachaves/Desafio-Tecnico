function compactarTexto(texto){
    let repeticoes = texto[0];
    let atual = texto[0];
    let contador = 1;
    for(let i = 1; i < texto.length; i++){
        if(texto[i] != atual){
            repeticoes += contador;
            contador = 1;
            atual = texto[i];
            repeticoes += atual;
        }
        else{
            contador++;
        }
    }
    repeticoes += contador;
    console.log(repeticoes);
    return repeticoes;
}

