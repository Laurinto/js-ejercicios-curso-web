//FUNCIONES

function calcularTriple(numero) {
return numero * 3;
}
console.log(calcularTriple(4));
//
function esPositivo(numero2) {
    return numero2 > 0;
}
console.log(esPositivo(5));
console.log(esPositivo(-2));
//
function obtenerMayor(a, b) {
    if (a > b) {
        return a;
    }
    else {
        return b;
    }
}
console.log(obtenerMayor(8, 3));
//
let numeros = [5, 10, 15, 20];
let suma = 0;
for (let i = 0; i < numeros.length; i++) {
suma += numeros[i];
}
console.log("La suma total es: " + suma);
//
//ARRAYS
let notas = [6, 8, 7, 9, 5];
let suma2 = 0;
for (let i = 0; i < notas.length; i++) {
    suma2 += notas[i];
}
let media = suma2 / notas.length;
console.log("La media es: " + media);
//
let numeros2 = [12, 4, 18, 7, 25, 10];
let mayor = numeros2[0];
for (let i = 1; i < numeros2.length; i++) {
    if (numeros2[i] > mayor) {
        mayor = numeros2[i];
    }
}
console.log("El mayor es: " + mayor);
//
let numeros3 = [2, 8, 4, 10, 7, 1];
let contador = 0;
for (let i = 0; i < numeros3.length; i++) {
    if (numeros3[i] > 5) {
        contador++;
    }
}
console.log("Hay " + contador + " números mayores que 5");
//

//FUNCIONES CON ARRAYS - PRÁCTICA GUIADA
let notas5 = [4, 7, 8, 3, 9, 5, 6]; /*Donde se almacenan las notas*/
function mostrarNotas5(array) { //Forma de mostrar las notas
    console.log("Listado de notas:"); //Lo que se escribirá
    for (let i5 = 0; i5 < array.length; i5++) {
        console.log(array[i5]);
    }
}
function sumarNotas5(array) { //Como se calculará las notas
    let suma5 = 0;
    for (let i5 = 0; i5 < array.length; i5++) {
        suma5 = suma5 + array[i5];
    }
    return suma5;
}
function calcularMedia5(array) {
    let suma5 = sumarNotas5(array);
    return suma5 / array.length;
}
function contarAprobados5(array) {
    let contador5 = 0;
    for (let i = 0; i < array.length; i++) {
            if (array[i] >= 5) {
        contador5++;
        }
    }
    return contador5;
}

mostrarNotas5(notas5); //Donde se muestran notas

console.log("Suma total: " + sumarNotas5(notas5)); //Forma de mostrar la suma
console.log("Media: " + calcularMedia5(notas5));
console.log("Aprobados: " + contarAprobados5(notas5));

function sumarPares6(numeros6) {
  let suma6 = 0 //contador de la suma
  for(i=0;i<numeros6.length;i++){ //bucle para mirar todos los numeros del bucle
    if (numero6 % 2 == 0){ //mirar si el numero es par
    suma6 += numero6;
    }
  }
  return suma6
}