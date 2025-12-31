/* Basandote en el array siguiente, crea una lista ul > li dinámicamente en el html 
que imprima cada uno de los albums.
 */
const albums = [
  "De Mysteriis Dom Sathanas",
  "Reign of Blood",
  "Ride the Lightning",
  "Painkiller",
  "Iron Fist",
];

const lista = document.createElement("ul")
for (let album of albums){
    const elemento = document.createElement("li")
    elemento.textContent = album
    lista.appendChild(elemento)
}
document.body.appendChild(lista)