

// añadir números en array
const entrada = document.querySelector("#entrada");
const boton = document.querySelector("button");
const salida = document.querySelector("#salida");
const numeros = [];

// al presionar boton
boton.addEventListener("click", ()=>{
    numeros.push(entrada.value);
    
    function sumaTotal(){
        // la suma es coger elemento a elemento y sumarlo con el elemento anterior
        const suma = (numeros.reduce((acumulador,numeroActual) => acumulador + parseInt(numeroActual),0));
        return suma;
    }

    function mediaNumero(){
        return (sumaTotal() / numeros.length).toFixed(2);
        
    }

    function numeroParImpar(){
        let contadorPar = 0;
        let contadorImpar = 0;

        for (numero of numeros){
            if (numero % 2 == 0){
                contadorPar++;
            }
            else{
                contadorImpar++;
            }
        }
        return `Hay ${contadorPar} números pares y ${contadorImpar} numeros impares.`;
    }

    const textos = [
        `Los numeros introducidos han sido ${numeros}.`,
        `La suma total de los numeros es de: ${sumaTotal()}.`,
        `La media de los números es de ${mediaNumero()}.`,
        `${numeroParImpar()}`
    ];

    const pExiste = salida.querySelectorAll("p"); // seleccionar todos los p que hay en la salida
    for (p of pExiste){ // bucle que recoge todos los p seleccionados anteriormente
        p.remove();
    }
    // SIMILAR, ABREVIADO, PARA APUNTES ==> pExiste.forEach(p => p.remove());

    for (let i = 0; i < textos.length;i++){
        const nuevoP = document.createElement("p");
        salida.appendChild(nuevoP);
        nuevoP.textContent = textos[i];
    }
    //salida de prueba
    console.log(textos);
});