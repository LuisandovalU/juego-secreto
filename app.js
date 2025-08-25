let numeroSecreto = 0;
let numerodeIntentos = 0;
let listaNumerosSorteados = [];
let numeroMaximo = 10;


function asignarTextoElemento(elemento, texto) {
    let elementoHTML = document.querySelector(elemento);
    elementoHTML.innerHTML = texto;
}

function verificarIntento() {
    let numerodeUsuario = parseInt(document.getElementById("valorUsuario").value);
    console.log(`Número de usuario: ${numerodeUsuario}`);
    console.log(`Intento número: ${numerodeIntentos}`);

    if (numerodeUsuario === numeroSecreto) {
        asignarTextoElemento("p", `¡Felicidades! Has acertado el número secreto en ${numerodeIntentos} ${numerodeIntentos === 1 ? 'intento' : 'intentos'}!`);
        document.getElementById("reiniciar").removeAttribute("disabled");
    } else {
        //El usuario no ha acertado el número secreto
        if (numerodeUsuario > numeroSecreto) {
            asignarTextoElemento("p", "El número secreto es menor que " + numerodeUsuario);
        } else {
            asignarTextoElemento("p", "El número secreto es mayor que " + numerodeUsuario);
        }
        numerodeIntentos++;
        limpiarCaja();
    }
    return;
}

function limpiarCaja() { 
    document.querySelector("#valorUsuario").value = "";     
}

function generarNumeroSecreto() {
    let numeroGenerado = Math.floor(Math.random() * numeroMaximo) + 1;

    console.log("Número generado:", numeroGenerado);
    console.log("Lista de sorteados:", listaNumerosSorteados);

    //Si ya sorteamos todos los números
    if (listaNumerosSorteados.length === numeroMaximo) {
        asignarTextoElemento("p", `¡Ya se han sorteado todos los números posibles!`);
        // Reiniciamos la lista para volver a empezar
        listaNumerosSorteados = [];
    }

    // Si el número generado está incluido en la lista, volvemos a intentarlo
    if (listaNumerosSorteados.includes(numeroGenerado)) {
        return generarNumeroSecreto();
    } else {
        listaNumerosSorteados.push(numeroGenerado);
        return numeroGenerado;
    }
}

function condicionesIniciales() {
    asignarTextoElemento("h1", "Juego del número secreto");
    asignarTextoElemento("p", `Indica un número entre 1 y ${numeroMaximo}`);
    numeroSecreto = generarNumeroSecreto();
    numerodeIntentos = 1;
}

function reiniciarJuego() {
    //Limpiar la caja
    limpiarCaja();
    //Generar condiciones iniciales
    condicionesIniciales();
    //Desactivar el botón de nuevo juego
    document.querySelector("#reiniciar").setAttribute("disabled", "true");
}

condicionesIniciales();