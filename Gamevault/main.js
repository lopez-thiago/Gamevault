
alert("¡Bienvenido a Gamevault!");

let total = 0;
let continuar = "si";

class Juego {
    constructor(id, nombre, precio, categoria, stock) {
        this.id = id;
        this.nombre = nombre;
        this.precio = precio;
        this.categoria = categoria;
        this.stock = stock;
    }

    vender(cantidad) {
        if (cantidad > 0 && cantidad <= this.stock) {
            this.stock -= cantidad;
            console.log("Venta realizada: " + this.nombre);
            console.log("Stock restante: " + this.stock);
            return true;
        } else {
            console.log("Cantidad inválida o stock insuficiente.");
            return false;
        }
    }
}

const juego1 = new Juego(1, "Cyberpunk 2077", 18000, "Rol", 5);
const juego2 = new Juego(2, "Minecraft", 15000, "Supervivencia", 4);
const juego3 = new Juego(3, "Slime Rancher", 7000, "Aventura", 8);
const juego4 = new Juego(4, "Red Dead Redemption 2", 20000, "Acción", 6);
const juego5 = new Juego(5, "Hollow Knight", 8000, "Metroidvania", 10);
const juego6 = new Juego(6, "Terraria", 5000, "Aventura", 10);
const juego7 = new Juego(7, "GTA V", 15000, "Acción", 6);

const catalogoJuegos = [
    juego1, juego2, juego3, juego4,
    juego5, juego6, juego7
];
function mostrarCatalogo() {
    console.log("===== GAMEVAULT =====");

    catalogoJuegos.forEach((juego, indice) => {
        console.log(
            indice + ". " +  juego.nombre +  " - $" + juego.precio + " - Stock: " + juego.stock);
    });
}
function filtrarPorPrecio(precioMaximo) {
    let juegosFiltrados = catalogoJuegos.filter(
        juego => juego.precio <= precioMaximo
    );

    console.log("Juegos con precio de hasta $" + precioMaximo);

    juegosFiltrados.forEach((juego) => {
        console.log(juego.nombre + " - $" + juego.precio);
    });
}
function mostrarNombres() {
    let nombresJuegos = catalogoJuegos.map(
        juego => juego.nombre
    );

    console.log("===== NOMBRES DE LOS JUEGOS =====");
    console.log(nombresJuegos);
}
function buscarPosicion(nombre) {
    let posicion = catalogoJuegos.findIndex(
        juego => juego.nombre.toLowerCase() === nombre.toLowerCase()
    );

    if (posicion !== -1) {
        console.log("El juego se encuentra en la posición: " + posicion);
    } else {
        console.log("El juego no se encuentra en el catálogo.");
    }
}
function calcularTotal(precio, cantidad) {
    return precio * cantidad;
}

const mostrarResultado = (mensaje) => {
    console.log(mensaje);
};

mostrarCatalogo();

setTimeout(() => {
    let nombreJuego = prompt("¿Qué juego deseas buscar?");

    if (nombreJuego !== null && nombreJuego !== "") {
        let juegoEncontrado = catalogoJuegos.find(
            juego => juego.nombre.toLowerCase() === nombreJuego.toLowerCase()
        );

        if (juegoEncontrado) {
            console.log("Juego encontrado:");
            console.log(juegoEncontrado);
        } else {
            console.log("El juego no se encuentra.");
        }
    }
let precioMaximo = Number(prompt("¿Cuál es el precio máximo que deseas gastar?"));

filtrarPorPrecio(precioMaximo);
mostrarNombres();
let nombrePosicion = prompt("¿Qué juego deseas ubicar en el catálogo?");

if (nombrePosicion !== null && nombrePosicion !== "") {
    buscarPosicion(nombrePosicion);
}
    while (continuar === "si") {
        let eleccion = Number(prompt("Ingresá el número del juego que deseas comprar."));

        if (eleccion === 0) {
            break;
        }

        let juegoSeleccionado = catalogoJuegos[eleccion - 1];

        if (juegoSeleccionado) {
            let cantidad = Number(prompt("¿Cuántas copias deseas comprar?"));

            if (juegoSeleccionado.vender(cantidad)) {
                total += calcularTotal(juegoSeleccionado.precio, cantidad);

                console.log("Subtotal: $" + calcularTotal(juegoSeleccionado.precio, cantidad));
            }
        } else {
            console.log("No se encontró el juego seleccionado.");
        }

        continuar = prompt("¿Quieres continuar la compra? Escribí si/no.");

        if (continuar === null) {
            continuar = "no";
        }
    }

    mostrarResultado("El total de tu compra es de $" + total);

    alert("Compra finalizada. Total: $" + total + " ¡Gracias por visitar Gamevault!");

}, 0);

