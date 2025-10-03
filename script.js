import { recuperaElementosAleatorios } from "./utils.js"

//Elementos del DOM
const comienzo = document.getElementById("btnComienzo");
const pausa = document.getElementById("btnpausa");
const reinicio = document.getElementById("btnReinicio");
const tiempo = document.getElementById("tiempo");
const texto = document.getElementById("entrada");
const palabraMuestra = document.getElementById("palabraDeMuestra");
const puntos = document.getElementById("puntos");
const nPalabras = document.getElementById("nPalabras");
const nTiempo = document.getElementById("nTiempo");
const palabrasCorrectas = document.getElementById("palabrasCorrectas");

//Array palabras de test
const arrayPalabras = [
    "hello", "goodbye", "house", "dog", "cat", "mouse", "elephant", "giraffe", "computer", "keyboard",
    "programming", "javascript", "python", "java", "html", "css", "development", "software", "hardware", "internet",
    "networks", "security", "algorithm", "function", "variable", "constant", "object", "class", "method", "inheritance", 
    "polymorphism", "encapsulation", "abstraction", "interface", "implementation", "compiler", "interpreter"
];

//Array palabras de comprobación
const arrayCheck = [
    "hola", "adiós", "casa", "perro", "gato", "ratón", "elefante", "jirafa", "computadora", "teclado",
    "programación", "javascript", "python", "java", "html", "css", "desarrollo", "software", "hardware", "internet",
    "redes", "seguridad", "algoritmo", "función", "variable", "constante", "objeto", "clase", "metodo", "herencia", 
    "polimorfismo", "encapsulamiento", "abstracción", "interfaz", "implementación", "compilador", "intérprete"
];

//Variables globales
let idIntervalo = null;
let momento = 0;
let enPausa = true;
let limPalabras = null;
let limTiempo = null;
let palabraCheck = null;


function main() {
    comienzo.addEventListener("click", comenzarTemporizador);
    pausa.addEventListener("click", alternarPausa);
    reinicio.addEventListener("click", reiniciarTemporizador);
    texto.addEventListener("keydown", comprobarTexto);

    pausa.disabled = true;
    texto.disabled = true;
}

//Función de botón comienzo
function comenzarTemporizador() {
    //Validaciones
    if (!(nPalabras.value > 0)) {
        alert("Inserte un número válido de palabras a realizar");
        return;
    }

    if (!(nTiempo.value > 0)) {
        alert("Inserte un número válido de tiempo límite");
        return;
    }

    limPalabras = nPalabras.value;
    nPalabras.disabled = true;
    
    limTiempo = nTiempo.value;
    nTiempo.disabled = true;

    tiempo.innerText = momento;
    console.log(recuperaElementosAleatorios(arrayPalabras, arrayCheck))
    //La magia de js, o se usa vbles auxiliates o no funciona
    const [aux1, aux2] = recuperaElementosAleatorios(arrayPalabras, arrayCheck);
    palabraMuestra.innerText = aux1
    palabraCheck = aux2

    pausa.disabled = false;
    comienzo.disabled = true;
    texto.disabled = false;
    continuarTest();
    texto.focus();
}

//Función que se ejecuta cada segundo para actualizar el tiempo
function actualizaTiempo() {
    //Incrementa en uno el contador de tiempo
    let valorTiempo = +tiempo.innerText;
    valorTiempo++;
    momento = valorTiempo;
    tiempo.innerText = valorTiempo.toString();

    //Comprueba si se ha llegado al límite de tiempo
    if (momento >= limTiempo) {
        alert("¡Se ha acabado el tiempo!\nTu puntuación es: " + puntos.innerText + " puntos en " + tiempo.innerText + " segundos.");
        reiniciarTemporizador();
    }
}

//Función de botón pausa
function alternarPausa() {
    if (enPausa === true) {
        continuarTest();
    } else {
        pausarTest();
    }
}

//Funciones auxiliares de pausa
function continuarTest() {
    idIntervalo = setInterval(actualizaTiempo, 1000);
    pausa.textContent = "Pausar Test";
    enPausa = false;
    texto.disabled = false;
}

function pausarTest() {
    clearInterval(idIntervalo);
    pausa.textContent = "Reanudar Test";
    enPausa = true;
    texto.disabled = true;
}

//Función de botón reinicio
function reiniciarTemporizador() {
    comienzo.disabled = false;
    pausa.disabled = true;
    pausarTest();
    nPalabras.disabled = false;
    limPalabras = null;

    momento = 0;
    tiempo.innerText = momento;
    palabraMuestra.innerText = "*******";
    texto.value = "";
    puntos.innerText = 0;
    palabrasCorrectas.innerText = 0;
    texto.disabled = true;
    nTiempo.disabled = false;
}

//Función que comprueba si la palabra escrita es correcta
function comprobarTexto(event) {
    if (event.key === 'Enter') {
        if (texto.value === palabraCheck) {
            palabrasCorrectas.innerText = +palabrasCorrectas.innerText + 1;
            puntos.innerText = +puntos.innerText + palabraMuestra.innerText.length;
            const [aux1, aux2] = recuperaElementosAleatorios(arrayPalabras, arrayCheck);
            palabraMuestra.innerText = aux1;
            palabraCheck = aux2;
            texto.value = "";
            if(+palabrasCorrectas.innerText == limPalabras){
                alert("¡Has completado el test!\nTu puntuación es: " + puntos.innerText + " puntos en " + tiempo.innerText + " segundos.");
                reiniciarTemporizador();
            }
        }
    }
}

document.addEventListener("DOMContentLoaded", main);