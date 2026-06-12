const boton = document.querySelector("button");
const texto = document.querySelector("#entrada");

nombres = [`clara`,`paula`,`martina`,`soledad`,`emma`,`ana`,`bea`,`diana`]

const salida = document.querySelector("#salida");
const nuevoP = document.createElement("p");

boton.addEventListener("click", () => {
    function estarNombre(){
        const incluyeNombre = nombres.includes(texto.value.toLowerCase());
        
        if (incluyeNombre){
            return `El nombre está en la lista :D`;
        }
        else{
            return `El nombre no está en la lista :'(`;
        }
    }

    nuevoP.textContent = estarNombre();
    salida.appendChild(nuevoP);
});