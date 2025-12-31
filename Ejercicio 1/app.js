/* 1.1 Usa querySelector para mostrar por consola el botón con la clase .showme */

const show = document.querySelector(".showme")
const contenidoShow = show.textContent
console.log(show)
console.log(contenidoShow)

/* 1.2 Usa querySelector para mostrar por consola el h1 con el id #pillado
 */

const pillado = document.querySelector("#pillado")
const contenidoPillado = pillado.textContent
console.log(pillado)
console.log(contenidoPillado)
/* 1.3 Usa querySelector para mostrar por consola todos los p
 */
const parrafos = document.querySelectorAll("p")
console.log(parrafos)
parrafos.forEach( parrafo =>{
    console.log(parrafo.textContent)
})
/* 1.4 Usa querySelector para mostrar por consola todos los elementos con 
la clase.pokemon
 */

const pokemons = document.querySelectorAll(".pokemon")
console.log(pokemons)
pokemons.forEach( pokemon => {
    console.log(pokemon.textContent)
})

/* 1.5 Usa querySelector para mostrar por consola todos los elementos con 
el atributo data-function="testMe". */
const elementos = document.querySelectorAll(`[data-function="testMe"]`)

console.log(elementos)
elementos.forEach(elemento =>{
    console.log(elemento.textContent)
})

/* 1.6 Usa querySelector para mostrar por consola el 3 personaje con el atributo 
data-function="testMe". */
const tercerelemento = document.querySelectorAll(`[data-function="testMe"]`)
console.log(tercerelemento[3])
console.log(tercerelemento[3].textContent)