const numbers = [1,4,-5,3,8,-6,0,19];
const pSolucion = document.querySelector("#solucion");

// contar los números positivos y negativos
function contadorNumeros(){
    
    let contadorPositivo = 0;
    let contadorNegativo = 0;

    for(const number of numbers){ //mira cada
        if(number >= 0){
            contadorPositivo++;
        }
        else if(number < 0){ //si es positivo
            contadorNegativo++;
        }
    }
    return `Hay ${contadorPositivo} números positivos y ${contadorNegativo} números negativos`;
}

/*
function(){
        if(contadorPositivo == 0 && contadorNegativo == 0){
        `No hay números positivos o negativos`
    }
    else{
        
    }
    }


*/

// RESULTADO
pSolucion.textContent = `${contadorNumeros()}`;