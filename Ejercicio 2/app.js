/* 1.1 Inserta dinamicamente en un html un div vacio con javascript.
 */
const div = document.createElement("div")
document.body.appendChild(div)

/* 1.2 Inserta dinamicamente en un html un div que contenga una p con javascript.
 */
const pEnDiv2 = document.createElement("p")
const div2 = document.createElement("div")
document.body.appendChild(div2)
div2.appendChild(pEnDiv2)
/* 1.3 Inserta dinamicamente en un html un div que contenga 6 p utilizando un 
	loop con javascript.
 */
const div3 = document.createElement("div")
document.body.appendChild(div3)
 
    for(let i=0; i<6;i++){
        const pendiv3= document.createElement("p")
        div3.appendChild(pendiv3)
        
    }

/* 1.4 Inserta dinamicamente con javascript en un html una p con el 
	texto 'Soy dinámico!'.
 */
const pDinamico = document.createElement("p")
pDinamico.textContent = "Soy Dinámico"
document.body.appendChild(pDinamico)

/* 1.5 Inserta en el h2 con la clase .fn-insert-here el texto 'Wubba Lubba dub dub'.
 */
const textoRick = document.querySelector(".fn-insert-here")
textoRick.textContent = "Wubba Lubba dub dub"
/* 1.6 Basandote en el siguiente array crea una lista ul > li con 
los textos del array.*/
  
const apps = ['Facebook', 'Netflix', 'Instagram', 'Snapchat', 'Twitter'];
const lista = document.createElement("ul")
lista.textContent = "lista"
document.body.appendChild(lista)
for(let i=0; i<apps.length; i++){
    const li= document.createElement("li")
    li.textContent = apps[i]
    lista.appendChild(li)
}

/* 1.7 Elimina todos los nodos que tengan la clase .fn-remove-me
 */
const toRemove = document.querySelectorAll(".fn-remove-me")

toRemove.forEach(element=>{
    document.body.removeChild(element);
})
/* 1.8 Inserta una p con el texto 'Voy en medio!' entre los dos div. 
	Recuerda que no solo puedes insertar elementos con .appendChild.
 */
const p = document.createElement("p")
p.textContent = "Voy en medio"
document.querySelector(".Primer-div").insertAdjacentElement("beforeend", p)

/* 1.9 Inserta p con el texto 'Voy dentro!', dentro de todos los div con la clase 
	.fn-insert-here
 */
const pDentro = document.createElement("p")
pDentro.textContent = "Voy dentro!"
const elementos = document.querySelectorAll(".fn-insert-here")
elementos.forEach (elemento =>{
    if (elemento.tagName === "DIV")
    elemento.insertAdjacentElement("beforeend", pDentro.cloneNode(true))
}
)


