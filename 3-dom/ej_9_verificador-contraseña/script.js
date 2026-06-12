
const contrasena = document.querySelector("#contrasenaPoner");
const button = document.querySelector("#boton");
const resultado = document.querySelector("#resultado");

const nuevoP = document.createElement("p");
resultado.appendChild(nuevoP);

button.addEventListener("click", () =>{
    const valContrasena = contrasena.value;
    
    
    function escribirCorrectamente(){
        if (valContrasena === ""){
            return "Está vacío el campo";
        }
        else if (valContrasena.length < 8){
            return "Necesitas al menos 8 carácteres";
        }
        else if (!/\d/.test(valContrasena)) { //revisa que la cadena [1-9] meta true comparando con el valor de contrasena a modo de ver si hay algo de la cadena en la variable
            return "Necesitas al menos un número";
        }
        else{
            return "EXITO";
        }
    }
    nuevoP.textContent = escribirCorrectamente(); // cambia el texto del p
    
});

