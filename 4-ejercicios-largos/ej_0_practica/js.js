const campo = document.querySelector("#campo-nombre");
const boton = document.querySelector("#btn-saludar");
const mensajeError = document.querySelector("#mensaje-error");
const resultado = document.querySelector("#resultado");
const textoSaludo = document.querySelector("#texto-saludo");

boton.addEventListener("click", () => {

const nombre = campo.value.trim();

if (!nombre) {

    mensajeError.classList.remove("oculto");
    campo.classList.add("campo-error");
    resultado.classList.add("oculto");
} else {
    mensajeError.classList.add("oculto");
    campo.classList.remove("campo-error");
    resultado.classList.remove("oculto");

    textoSaludo.textContent = `¡HASTA NUNCA, ${nombre}! VETE DE JavaScript.`;
};
});

campo.addEventListener("input", () => {
    mensajeError.classList.add("oculto");
    campo.classList.remove("campo-error");
});