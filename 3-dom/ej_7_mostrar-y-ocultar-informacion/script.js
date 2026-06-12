const boton = document.querySelector("#pulsar");
const salida = document.querySelector(".informacion");

boton.addEventListener("click", ()=>{
    if (salida.style.display == "none"){
        salida.style.display = "block";
    }
    else{
        salida.style.display = "none";
    }
});