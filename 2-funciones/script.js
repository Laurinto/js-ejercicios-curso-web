function calcularCuadrado(numero){ /*La función le das un parámetro que necesitará de fuera*/
    return numero * numero; /*Devuelve al global "numero * numero"*/
}

let resultado = calcularCuadrado(5); /*a calcularCuadrado se le da un argumento, para que después el parámetro lo coja*/
console.log("El cuadrado de 5 es: "+resultado);
console.log("El resultado de la función es:"+resultado);

/*Sin  */
console.log("El cuadrado de 10 es: "+calcularCuadrado(10));

////// PRÁCTICA //////

function resultadoMultiplicacion(numero1,numero2){
    return numero1 * numero2;
}

console.log(+resultadoMultiplicacion(2,3)); /*Con esto no hace falta que se llame a una variable, salvo que se tenga que hacer referencia al número concreto*/