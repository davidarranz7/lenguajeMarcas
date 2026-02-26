// Lo que hace este codigo es cambiar el texto del titulo a "hola mundo" pero utilizando el metodo
//  getElementById que lo que hace es buscar el elemento por su id y luego cambiar su contenido de texto utilizando la propiedad textContent.

const titulo = document.getElementById("titulo");
titulo.textContent = "hola mundo";

//lo que hace este coido es cambiar el color de la letra de los parrafos
//pero utilizando el metodo querySelectorAll que lo que hace es seleccionar todos los elementos que 
// coincidan y utilizando el haciendo un bucle que recorra todos los parrafos y con el style.color le asignamos el color azul a cada parrafo.

const parrafos = document.querySelectorAll(".texto");
parrafos.forEach(parrafo => {
    parrafo.style.color = "blue";
});

//en este ejercicio solo pedian que con el boton se modificaran todos los 
// parrafos pero yo lo hice de manera que se modificara uno por uno nada mas
//utilizando una variable let 
// dos constantes una con el id que es el del boton y otra con la clase
//y con el querySelectorAll y asi selecionamos toda la clase 
//

let indice = 0;

const boton = document.getElementById("boton");
const item = document.querySelectorAll(".item");

boton.addEventListener("click", () => {
    if (indice < item.length) {
        item[indice].textContent = "texto modificado";
        item[indice].style.color = "red";
        indice++;
    }
});

//ejercicio lo mismo cambiadno el texto por el id

const mensaje = document.getElementById("mensaje");

mensaje.textContent = "texto modificado";

//lo mimo lo que hacemos ahora es selecionar pero todos los elementos con la clase
//luego hacemos un bcle para recorrerlos y hacerle el cambio que neesita

const cajas = document.querySelectorAll (".caja");

cajas.forEach(caja => {
    caja.style.color = "green";
});

//aqui lo que hacemos es lo que podriamos hacer mas sencillo si no hubiera un texto con cosas
//lo que hicinmos es 

const parrafo2 = document.querySelectorAll("section p");

parrafo2.forEach(parrafo => {
    if (parrafo.textContent.trim() === "Primer párrafo") {
        parrafo.style.color = "red";

    }
});

//lo mismo de siempre pero ahora con el boton y el texto del parrafo

const boton2 = document.getElementById("btn");
const texto = document.getElementById("texto");

boton2.addEventListener("click", () => {
    texto.textContent = "Texto modificado";
    texto.style.color = "purple";
});

const boton3 = document.getElementById("btnCambiar");
const notas = document.querySelectorAll(".nota");

boton3.addEventListener("click", () => {
    notas.forEach(nota => {
        nota.textContent = "Aprobados";
        nota.style.color = "green";
    });
});

//

const tituloPrincipal = document.getElementById("tituloPrincipal")
const boton4 = document.getElementById("btnCambiarTitulo")
const descipcion = document.querySelectorAll(".descripcion")

boton4.addEventListener("click" , () =>{
    tituloPrincipal.textContent = "titulo modificado "
    tituloPrincipal.style.color = "blue"
    
    descipcion.forEach(parrafo => {
        parrafo.style.color = "red"
    })
})

//

const productos = document.querySelectorAll(".producto");
const boton6 = document.getElementById("btnSiguiente");

let indice1 = 0;

boton6.addEventListener("click", () => {

    // Resetear todos
    productos.forEach(producto => {
        producto.style.color = "black";
    });

    // Pintar el actual
    productos[indice1].style.color = "red";

    // Avanzar
    indice1++;

    // Si llega al final, volver al inicio
    if (indice1 === productos.length) {
        indice1 = 0;
    }

});