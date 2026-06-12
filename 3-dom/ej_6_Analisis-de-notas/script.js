const salida = document.querySelector("#salida");


const notas = [2,5,6,4,4,8,7,5,9,10,5,3,8];

function notaMedia(){
    const sumaMedia = (notas.reduce((accumulator,currentNumber) =>{
        return accumulator + currentNumber;
    }, 0))/ (notas.length);
    return `La media de la clase es de ${sumaMedia.toFixed(2)}.`;
};

function cantidadAprobadosSuspensos(){
    // bucle con contadores
    let contadorAprobados=0;
    let contadorSuspensos=0;
    for(const nota of notas){
        if (nota < 5){
            contadorSuspensos++;
        }
        else{
            contadorAprobados++;
        }
    }
    return `Hay ${contadorAprobados} aprobados y ${contadorSuspensos} suspensos.`;
};

function notaMasAltaBaja(){
    return `La nota más alta es ${Math.max(...notas)} y la nota más baja es ${Math.min(...notas)}`
};

//SALIDA
let textos = [];
textos.push(notaMedia(),cantidadAprobadosSuspensos(),notaMasAltaBaja());
console.log(textos);

for(let i = 0; i<textos.length;i++){
    const nuevoP = document.createElement("p");
    salida.appendChild(nuevoP);
    nuevoP.textContent = textos[i];
}
