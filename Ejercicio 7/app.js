const places = ["Gondor", "Mordor", "Rivendel", "La Comarca", "Nümenor"];
const lista = document.createElement("ul")
for(let place of places){
    const elemento = document.createElement("li")
    elemento.textContent = place
    lista.appendChild(elemento)
}
document.querySelector('[data-function="printHere"]').appendChild(lista)