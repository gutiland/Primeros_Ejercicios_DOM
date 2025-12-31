/* 1.1 Añade un botón a tu html con el id btnToClick y en tu javascript añade el 
evento click que ejecute un console log con la información del evento del click
 */
const boton = document.createElement("button")
boton.textContent= "INFO"
boton.id = "btnClick"
boton.onclick = function (){
    console.log("si haces click habrá un evento")
}
document.body.appendChild(boton)

/* 1.2 Añade un evento 'focus' que ejecute un console.log con el valor del input.
 */
let focusEvent = function(focus){
    console.log(document.querySelector(".focus").value)
}
document.querySelector(".focus").addEventListener("focus", focusEvent)



/* 1.3 Añade un evento 'input' que ejecute un console.log con el valor del input. */

let inputEvent = function(input){
    console.log(document.querySelector(".value").value)
}
console.log(document.querySelector(".value").addEventListener("input", inputEvent))