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