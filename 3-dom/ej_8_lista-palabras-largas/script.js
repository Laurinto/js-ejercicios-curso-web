// añadir palabra a un array que se mostrará siempre

const entrada = document.querySelector("#entrada");
const boton = document.querySelector("button");
const salida = document.querySelector("#salida");
let palabras = [];

const nuevoUl = document.createElement("ul");
salida.appendChild(nuevoUl);

boton.addEventListener("click", ()=>{
    palabras.push(entrada.value);
    
    const nuevoLi = document.createElement("li");
    nuevoUl.appendChild(nuevoLi);
    nuevoLi.textContent = entrada.value;

    const nuevoP = document.createElement("p");
    const pExiste = salida.querySelector("p");
    if (pExiste){pExiste.remove();}
    salida.appendChild(nuevoP);

    function contadorPalabrasMayorCinco(){
        const contador = palabras.filter(palabra => palabra.length > 5).length;
        return contador;
    }

    nuevoP.textContent = `Hay ${contadorPalabrasMayorCinco()} palabras que tienen más de 5 carácteres.`
});