// try, catch, finally

let continuar = 'S';
let fatorial = 1;

while(continuar == 'S' || continuar == 's'){
    try{
        fatorial = 1;
        let n = prompt("Digite um numero: ");

        if(n < 0){
        throw new Error('Numero negativo');
        }

        else if(n == 0){
            console.log("O fatorial é 1");
        }
        else{
            for(let i = n; i > 1; i--){
                fatorial *= i;
            }
            console.log(`O fatorial de ${n} é ${fatorial}`);
        }
    } catch (error){
        console.log(error.message);
    } finally{
        continuar = prompt('Deseja continuar?');
    }
} 

console.log('Encerrando...');