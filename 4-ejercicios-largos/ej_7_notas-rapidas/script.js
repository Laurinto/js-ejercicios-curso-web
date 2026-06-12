/*
// let notas = [];

const texto = document.querySelector("textarea");
const botonAnadir = document.querySelector("#boton-entrada");
const seccionSalida = document.querySelector("#seccion-salida");
const div = document.querySelector("div");


// recuperar datos
const guardado = JSON.parse(localStorage.getItem(`notas`));
if (guardado && guardado.length > 0){
    notas = guardado;
    guardado.forEach((nota, index) => { // mira para todos los arrays
        const nuevoDiv = document.createElement("div");
        seccionSalida.appendChild(nuevoDiv);

        const nuevaNota = document.createElement("article");
        nuevaNota.textContent = nota;
        nuevoDiv.appendChild(nuevaNota);

        const nuevoBotonFavorito = document.createElement("button");
        nuevoBotonFavorito.textContent = "Favorito";
        nuevoDiv.appendChild(nuevoBotonFavorito);

        const nuevoBotonEliminar = document.createElement("button");
        nuevoBotonEliminar.textContent = "Eliminar";
        nuevoDiv.appendChild(nuevoBotonEliminar);
    });
}


botonAnadir.addEventListener("click", ()=>{
    // añadir el texto a un string

    function estarVacio(){
        return texto.value.trim() ==="";
        }

    if(estarVacio()){
        alert("El texto está vacío");
        return;
    }
    else{
        notas.push(texto.value);
        localStorage.setItem(`notas`, JSON.stringify(notas));

        const nuevoDiv = document.createElement("div"); // padre
        seccionSalida.appendChild(nuevoDiv);

        const nuevaNota = document.createElement("article"); // hijo
        nuevaNota.textContent = texto.value;
        nuevoDiv.appendChild(nuevaNota);

        const nuevoBotonFavorito = document.createElement("button"); // hijo
        nuevoBotonFavorito.textContent = "Favorito";
        nuevoDiv.appendChild(nuevoBotonFavorito);

        const nuevoBotonEliminar = document.createElement("button"); // hijo
        nuevoBotonEliminar.textContent = "Eliminar"
        nuevoDiv.appendChild(nuevoBotonEliminar);

        nuevoBotonFavorito.addEventListener("click", ()=>{
            nuevaNota.classList.toggle("favorito");
        });

        nuevoBotonEliminar.addEventListener("click", ()=> {
            nuevoDiv.remove(); // dentro de la sección, elimina el nuevo div
            // BORRAR DEL ARRAY TAMBIÉN
        });
    }
});


*/