/*
EJERCICIO 1
for(let i=0; i < 50;i++){
    if (i%3 == 0){
        console.log(i);
    }
}

EJERCICIO 2
let n = 5;
let i = 1;
let resultado = n;

while(i < n){
    resultado *= i;
    i++;
    console.log(resultado);
}

EJERCICIO 3
let nombres = ["Josefa","Gladio","Pilar"];

for(i=nombres.length-1;i>=0;i--){
    console.log(nombres[i]);
}

EJERCICIO 4
let nombres = ["Josefa","Gladio","Pilar"];

for(i=0;i<nombres.length;i++){
    console.log(`${i+1} => ${nombres[i]}`);
}

EJERCICIO 5
let numero = 1;

for(i=0;i<100;i++){
    if(i%2 == 0){
        numero += i;
        console.log(numero);
    }
}

EJERCICIO 6
let nombres = ["Josefa","Gladio","Pilar"];
let numero = 2;
let hayONo = false;

for(i=0;i<nombres.length;i++){
    if(i == numero){
        hayONo = true;
        console.log(hayONo);
    }
    else{
        hayONo = false;
        console.log(hayONo)
    }
}

EJERCICIO 7
for(i=0;i<=10;i++){ // cada tabla
    console.log(`TABLA DEL ${i}`)
    for (j=0;j<=10;j++){ // cada operación
        console.log(`${i} * ${j} = ${i*j}`)
    }
}

EJERCICIO 8
let numeros = [1,4,-5,3,8,-6,0,19]

let contadorPositivo = 0;
let contadorNegativo = 0;

for(const numero of numeros){ //mira cada
    if(numero >= 0){
        contadorPositivo++;
    }
    else if(numero < 0){ //si es positivo
        contadorNegativo++;
    }
}

console.log(`hay ${contadorPositivo} positivos y ${contadorNegativo} negativos`)

EJERCICIO 9
let piramide = ``;

for (let i=1;i<=5;i++){
    piramide = piramide + `*`
    console.log(piramide);
}

EJERCICIO 10
for (let i=3;i>=0;i--){
    setTimeout(()=>{console.log(i);},(3-i) * 1000);
}
*/
