let frase = prompt('Digite uma frase: ').toLowerCase().split(" ");

let novaFrase = "";

for(let k = 0; k < frase.length; k++){
    novaFrase += frase[k];
}

function palindromo(frase){
    let j = frase.length - 1;
    for(let i = 0; i < Math.floor(frase.length / 2); i++){
        if (frase[i] != frase[j]){
            return -1;
        }
        j--;
    }
    return 1;
}

if (palindromo(novaFrase) == 1){
    console.log('É palíndromo!');
}
else{
    console.log('Não é palíndromo!');
}