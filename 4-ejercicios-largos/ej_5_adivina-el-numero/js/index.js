const entrada = document.querySelector("#entrada");
const botonEntrada = document.querySelector("#boton-entrada");
const salida = document.querySelector("#salida");

const numero = Math.round(Math.random()*100);
console.log(numero);

const guardados = [];

function hayError(){
            if(entrada.value === ""){
                return "No vas a hablar?";
            }
            if (isNaN(parseFloat(entrada.value))){
                return `eso NO es un número, no me tomes el pelo`;
        }
}

function MenorOMayor(){
            
        if (entrada.value == numero){
            return `adivinaste el número, ¡es ${numero}! Lo adivinaste en ${guardados.length} intentos`;
        }
        else if (entrada.value > numero){
            return `menos`;
        }
        else{
            return `más`;
        }
}

// RESULTADO
function juego(){
    if (hayError()){
        console.log(hayError())
    }
    else{
        guardados.push(entrada.value);
        console.log(MenorOMayor());
    }
}
entrada.addEventListener("keyup", (evento) => {
    
    if (evento.key === "Enter"){ 
        juego();
    }
});

botonEntrada.addEventListener("click",(evento)=>{
    juego();
})