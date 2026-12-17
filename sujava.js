
// VARIABLES Y CONSTANTES

const pantalla = document.getElementById("pantalla");
const mensaje = document.getElementById("mensaje");

const numeros = document.querySelectorAll(".numero");
const operadores = document.querySelectorAll(".operador");

let numero1 = 0;
let operacion = "";
let nuevoNumero = true;
let contador = 0;

// ARREGLO PARA EL HISTORIAL

let historial = [];


// FUNCION PARA INGRESAR NUMEROS

function ingresarNumero(valor) {

    if (nuevoNumero || pantalla.value == "Error") {
        pantalla.value = "0";
        nuevoNumero = false;
    }

    if (valor == ".") {

        if (!pantalla.value.includes(".")) {
            pantalla.value += ".";
        }

    } else if (pantalla.value == "0") {

        pantalla.value = valor;

    } else {

        pantalla.value += valor;
    }

    mensaje.textContent = "✏️ Escribiendo...";
}


// EVENTOS DE LOS BOTONES NUMERICOS

numeros.forEach((boton) => {

    boton.addEventListener("click", () => {

        ingresarNumero(boton.value);

    });

});


// FUNCION PARA SELECCIONAR OPERACION

function seleccionarOperacion(valor) {

    if (pantalla.value == "Error") {
        return;
    }

    if (operacion != "" && nuevoNumero == false) {
        calcular();
    }

    if (pantalla.value == "Error") {
        return;
    }

    numero1 = parseFloat(pantalla.value);
    operacion = valor;
    nuevoNumero = true;

    mensaje.textContent = `✨ Operación seleccionada: ${operacion}`;
}


// EVENTOS DE LOS OPERADORES

operadores.forEach((boton) => {

    boton.addEventListener("click", () => {

        seleccionarOperacion(boton.value);

    });

});


// FUNCION PRINCIPAL DE CALCULO

function calcular() {

    if (operacion == "" || nuevoNumero == true) {
        return;
    }

    let numero2 = parseFloat(pantalla.value);
    let resultado;

    switch (operacion) {

        case "+":
            resultado = numero1 + numero2;
            break;

        case "-":
            resultado = numero1 - numero2;
            break;

        case "*":
            resultado = numero1 * numero2;
            break;

        case "/":

            if (numero2 == 0) {

                pantalla.value = "Error";
                pantalla.classList.remove("correcto");
pantalla.classList.add("error");
                mensaje.textContent = "🥺 No se puede dividir entre cero";
                operacion = "";
                nuevoNumero = true;

                return;
            }

            resultado = numero1 / numero2;
            break;

        case "%":

            if (numero2 == 0) {

                pantalla.value = "Error";
                pantalla.classList.remove("correcto");
pantalla.classList.add("error");
                mensaje.textContent = "🥺 Operación no válida";
                operacion = "";
                nuevoNumero = true;

                return;
            }

            resultado = numero1 % numero2;
            break;
    }

    // REDONDEAR RESULTADO

    resultado = Number(resultado.toPrecision(12));

    // MOSTRAR RESULTADO

    pantalla.value = resultado;

    pantalla.classList.remove("error");
pantalla.classList.add("correcto");

    mensaje.textContent = "🌸 ¡Resultado listo!";

    // CONTADOR

    contador++;

    document.getElementById("contador").textContent =
        `Operaciones realizadas: ${contador}`;

    // TEMPLATE LITERAL

    let registro = `${numero1} ${operacion} ${numero2} = ${resultado}`;

    // AGREGAR AL ARREGLO

    historial.push(registro);

    mostrarHistorial();

    console.log(registro);
    console.table(historial);

    operacion = "";
    nuevoNumero = true;
}


// EVENTO DEL BOTON IGUAL

document.getElementById("igual").addEventListener("click", calcular);


// FUNCION PARA MOSTRAR HISTORIAL

function mostrarHistorial() {

    const lista = document.getElementById("lista");

    lista.innerHTML = "";

    historial.forEach((registro) => {

        lista.innerHTML += `<li>🌷 ${registro}</li>`;

    });
}


// FUNCION PARA LIMPIAR PANTALLA
pantalla.classList.remove("correcto");
pantalla.classList.remove("error");
function limpiarPantalla() {

    pantalla.value = "0";
    numero1 = 0;
    operacion = "";
    nuevoNumero = true;

    mensaje.textContent = "💗 ¡Vamos a calcular!";
}


// EVENTO DEL BOTON AC

document.getElementById("limpiar").addEventListener("click", limpiarPantalla);


// FUNCION PARA BORRAR UN CARACTER

function borrarCaracter() {

    if (nuevoNumero == true) {
        return;
    }

    pantalla.value = pantalla.value.slice(0, -1);

    if (pantalla.value == "") {
        pantalla.value = "0";
    }
}


// EVENTO DEL BOTON BORRAR

document.getElementById("borrar").addEventListener("click", borrarCaracter);


// BORRAR HISTORIAL CON CONFIRMACION

document.getElementById("borrarHistorial").addEventListener("click", () => {

    let respuesta = window.confirm("¿Deseas borrar el historial? 🌸");

    if (respuesta == true) {

        historial = [];

        mostrarHistorial();

        mensaje.textContent = "🧹 Historial eliminado";
    }

});


// EVENTOS DEL TECLADO

document.addEventListener("keyup", (event) => {

    let tecla = event.key;

    if ("0123456789.".includes(tecla) && tecla.length == 1) {

        ingresarNumero(tecla);

    } else if (["+", "-", "*", "/", "%"].includes(tecla)) {

        seleccionarOperacion(tecla);

    } else if (tecla == "Enter" || tecla == "=") {

        calcular();

    } else if (tecla == "Backspace") {

        borrarCaracter();

    } else if (tecla == "Escape") {

        limpiarPantalla();
    }

});
// EVENTOS DEL MOUSE

const botones = document.querySelectorAll("button");

botones.forEach((boton) => {

    // CUANDO EL MOUSE ENTRA

    boton.addEventListener("mouseover", () => {
        boton.classList.add("encima");
    });

    // CUANDO EL MOUSE SALE

    boton.addEventListener("mouseout", () => {
        boton.classList.remove("encima");
        boton.classList.remove("presionado");
    });

    // CUANDO PRESIONAMOS EL MOUSE

    boton.addEventListener("mousedown", () => {
        boton.classList.add("presionado");
    });

    // CUANDO SOLTAMOS EL MOUSE

    boton.addEventListener("mouseup", () => {
        boton.classList.remove("presionado");
    });

});


// EVENTO DOBLE CLIC

pantalla.addEventListener("dblclick", () => {

    window.alert("🎀 ¡Bienvenido a la calculadora Kawaii! 💗");

});