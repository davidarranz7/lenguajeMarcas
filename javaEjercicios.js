const prompt = require("prompt-sync")();

/*

let numero = 857;

let centenas = (numero - (numero % 100)) / 100;
let decenas = ((numero % 100) - (numero % 10)) / 10;
let unidades = numero % 10;

console.log("Centenas: " + centenas);
console.log("Decenas: " + decenas);
console.log("Unidades: " + unidades);

//
//===================================================================================================================================
// Pedimos los números
const prompt = require("prompt-sync")();

// Pedir número mujer hasta que sea válido
let numeroMujer;

while (true) {
    numeroMujer = parseInt(prompt("Mujer (1-5): "));
    
    if (numeroMujer >= 1 && numeroMujer <= 5) {
        break; // sale del bucle si es correcto
    } else {
        console.log("Número inválido. Debe estar entre 1 y 5.");
    }
}

// Pedir número hombre hasta que sea válido
let numeroHombre;

while (true) {
    numeroHombre = parseInt(prompt("Hombre (6-10): "));
    
    if (numeroHombre >= 6 && numeroHombre <= 10) {
        break;
    } else {
        console.log("Número inválido. Debe estar entre 6 y 10.");
    }
}

// Multiplicación
let resultado = numeroMujer * numeroHombre;

console.log("Resultado:", resultado);

if (resultado % 2 === 0) {
    console.log("El resultado es PAR");
} else {
    console.log("El resultado es IMPAR");
}


//============================================================================================================================

//El total son 200 €.  //200 + 21*200/100

let precio = 200;
let iva = 21;

let precioConIva = precio + ((iva*precio) /100)

console.log("el precio con el iva seria " + precioConIva);

//==========================================================================================================================================

let ladoCuadrado = 40;
let numeroLados = 4

let area = ladoCuadrado*ladoCuadrado
let perimetro = numeroLados*ladoCuadrado

console.log("El area del cuadrado es: " + area + " y el perimetro del cuadrado es: " + perimetro );

//===============================================================================================================================================

let nombre;
nombre = prompt("escribe tu nombre ")

console.log("hola " + nombre)

//===============================================================================================================================================

let numero;
let total = 0;

for(i=0;i<3;i++){
    numero = parseInt(prompt("escribe un numero "))
    total = numero + total;
}
let resultadoFinal = total /3;

console.log(" el resultado es " +  resultadoFinal)

//===============================================================================================================================================


let kilometros;
let litro;

kilometros = parseInt(prompt("Escriba los kilometros que ha recorrido "))
litro = parseInt(prompt("Escriba los litros que ha consumido "))

console.log(" su coche consume por litro " + (litro/kilometros))

//===============================================================================================================================================

//horas : 2 minutos 30

let horas = 2
let minutos = 30
let segundos;

segundos = (((horas*60)+minutos)*60);

console.log("Total de segundos son " + segundos)

//===============================================================================================================================================


let numero1;

numero1 = parseInt(prompt(" Esscribe cualquier nuemro de dos unidades "))

let decenas1 = ((numero1 % 100) - (numero1 % 10)) / 10;
let unidades1 = numero1 % 10;

console.log("las unidades son " + unidades1 + " y las decenas son " + decenas1)

//===============================================================================================================================================


let varUno = 10;
let varDos = 30;

let temporal = varUno; // guardamos el 10

varUno = varDos;       // ahora varUno vale 30
varDos = temporal;     // ahora varDos vale 10

console.log("varUno vale:", varUno);
console.log("varDos vale:", varDos);

//===============================================================================================================================================


let numero2;

numero2 = parseInt(prompt(" escribe un nuemro "))

let esPar = numero2 % 2 == 0;

console.log("¿Es par? :", esPar);

//===============================================================================================================================================





let total = 0;

// Pedimos el primer número fuera del bucle
let numero = parseInt(prompt("Escribe un número: "));

let numeroMayor = numero;
let numeroMenor = numero;
total += numero;

// Ahora pedimos los otros dos
for (let i = 0; i < 3; i++) {

    numero = parseInt(prompt("Escribe un número: "));
    total += numero;

    if (numero > numeroMayor) {
        numeroMayor = numero;
    }

    if (numero < numeroMenor) {
        numeroMenor = numero;
    }
}

console.log("La suma es: " + total);
console.log("El número mayor es: " + numeroMayor);
console.log("El número menor es: " + numeroMenor);


//===============================================================================================================================================


let numero = parseInt(prompt("Escribe un número"));

for (let i = 1; i <= numero; i++) {
    console.log(i);
}


//===============================================================================================================================================


let numero4=parseInt(prompt("Escribe un numero"))

if(numero4>0){
    console.log("Numero positivo")
}else if(numero4<0){
    console.log("numero negativo")
}else{
    console.log("el nuemro es cero")
}

//===============================================================================================================================================
*/
let pares=0;
let impares=0;

for(let i=0; i<5;i++){
let numero5 = parseInt(prompt("Escribe un numero "))
if(numero5%2 == 0){
    pares ++;
}else{
    impares++;
}

}
console.log("numeros pares " + pares + " numeros impares " + impares)












