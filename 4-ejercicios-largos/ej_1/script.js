let intCuenta = document.querySelector(".introCuenta");
let intValoracion = document.querySelector(".introValoracion");
let porcentAplicado = 0;

let resultado = document.querySelector("#resultado");

let hayError = true;

function comprobacionError(){
    let intCuentaConv = Number(intCuenta.value);
    let intValoracionConv = Number(intValoracion.value);

    if(intCuenta.value !== "" && intValoracion.value !== ""){
        if (intValoracionConv >= 9 && intValoracionConv <= 10){
            porcentAplicado = 15;
            hayError = false;
        }
        else if(intValoracionConv >= 6){
            porcentAplicado = 10;
            hayError = false;
        }
        else if (intValoracionConv >= 3){
            porcentAplicado = 5;
            hayError = false;
        }
        else if (intValoracionConv >= 1){
            porcentAplicado = 0;
            hayError = false;
        }
        else{
        hayError = true;
        }
    }
    else{
        hayError = true;
    }
    
    
}

function queMostrar(){
    comprobacionError();

    if (hayError == false){
        
        let intCuentaConv = Number(intCuenta.value);
        const propinaEuros = (intCuentaConv * porcentAplicado)/ 100;
        const precioTotal = propinaEuros + intCuentaConv;
        resultado.innerHTML =`
        <p>Porcentaje aplicado: ${porcentAplicado} %</p>
        <p>Importe de la propina: ${propinaEuros} €</p>
        <p>Precio total: ${precioTotal} €</p>
        `;
    }
    else{
        resultado.innerHTML = "<p>ERROR</p>";
    }
}