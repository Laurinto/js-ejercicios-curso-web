// datos necesarios
const entrada = document.querySelector("#entrada");
const boton = document.querySelector("#generar");
const resultado = document.querySelector("#resultado"); // contenedor tabla


boton.addEventListener("click", () =>{
    const tabla = document.querySelector("table");
    if (tabla){tabla.remove();} // borrar tabla anterior
        
    const nuevoTable = document.createElement("table"); // tabla y filas
    const nuevoTr = document.createElement("tr");
    resultado.appendChild(nuevoTable);

    
    for(let i=1;i<=10; i++){ // filas
        const nuevoTr = document.createElement("tr");
        const numeroMultiplicacion = entrada.value * i; // multiplicación
        const texto = [ // textos posibles a poner
            `${entrada.value} x ${i} =`, 
            `${numeroMultiplicacion}`
        ];
        
        for (let j=0;j<texto.length; j++){ // celdas
            const nuevoTd = document.createElement("td");
            const textoTd = document.createTextNode(texto[j]); // contenido texto
            
            nuevoTd.appendChild(textoTd);
            nuevoTr.appendChild(nuevoTd);
        }
        nuevoTable.appendChild(nuevoTr);
    }
});