const boton = document.querySelector("button");
const numero = document.querySelector("input");
const contenedor = document.querySelector("#salida");
const nuevoP = document.createElement("p");

boton.addEventListener("click", ()=>{

    function queColorUsar(){
    if (numero.value > 50){
        contenedor.style.background = "green";
        return `Número mayor que 50`;
    }
    else if (numero.value == 50){
        contenedor.style.background = "blue";
        return `Número igual a 50`;
    }
    else {
        contenedor.style.background = "red";
        return `Número menor que 50`;
    }
}

contenedor.appendChild(nuevoP);
nuevoP.textContent = queColorUsar();

});