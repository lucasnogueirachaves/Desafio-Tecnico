/* 
Escreva um programa em que o usuário insira os coeficientes a, b e c de
uma equação quadrática da forma:
ax2 + bx + c = 0

O programa deve:
1. Calcular o discriminante (Δ) pela fórmula: Δ = b2 − 4ac
2. Avaliar o valor de Δ para determinar o número de raízes reais:
Se Δ > 0, exibir as duas raízes reais e distintas.
Se Δ = 0, exibir uma raiz real (raiz dupla).
Se Δ < 0, informar que a equação não possui raízes reais.
3. Usar a fórmula de Bhaskara para calcular as raízes (caso existam) e
imprimir na tela tais raízes:
*/

let a = prompt('A: ');
let b = prompt('B: ');
let c = prompt('C: ');

let discriminante = b ** 2 - 4 * a * c;

if (discriminante > 0){
    let x1 = (-b + Math.sqrt(discriminante)) / 2 * a;
    let x2 = (-b - Math.sqrt(discriminante)) / 2 * a;

    console.log(`Raizes: x1: ${x1} e x2: ${x2}`);
}
else if (discriminante == 0){
    let x1 = (-b + Math.sqrt(discriminante)) / 2 * a;

    console.log(`Raiz x1: ${x1}`);
}
else {
    console.log('Não tem raiz');
}