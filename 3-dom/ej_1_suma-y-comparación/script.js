const number1 = document.querySelector("#number1");
const number2 = document.querySelector("#number2");
const button = document.querySelector("button");
const sectionResultado = document.querySelector("#resultado");

const pNuevo1 = document.createElement("p");
const pNuevo2 = document.createElement("p");

button.addEventListener("click", () =>{ //AL HACER CLIC
    const numNumber1 = parseFloat(number1.value); // de string a num
    const numNumber2 = parseFloat(number2.value);

    sectionResultado.appendChild(pNuevo1);
    sectionResultado.appendChild(pNuevo2);

    function hayError(){ // errores
        if(number1.value === "" || number2.value === ""){ // No hay números introducidos
            return "No hay números introducidos";
        }
        else if (isNaN(numNumber1) || isNaN(numNumber2)){ //Introduce números únicamente
            return "Introduce números únicamente";
        }
    }

    function sumaNumeros(){ // suma
        return `${numNumber1} + ${numNumber2} = ${numNumber1 + numNumber2}`;
    }

    function comparacionNumeros (){ // comparación
        if (numNumber1 > numNumber2){
            return `${numNumber1} es mayor que ${numNumber2}.`;
        }
        else if(numNumber1 == numNumber2){
            return `${numNumber1} y ${numNumber2} tienen el mismo valor.`;
        }
        else {
            return `${numNumber1} es menor que ${numNumber2}`;
        }
    }
    // RESULTADOS
    let error = hayError();
    if (error){
        pNuevo1.textContent = error;
        pNuevo2.textContent = "";
        return;
    }
    else{
        pNuevo1.textContent = sumaNumeros();
        pNuevo2.textContent = comparacionNumeros();
    }
});
