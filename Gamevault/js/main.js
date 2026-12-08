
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
            return true;
        } else {
            return false;
        }
    }
}

const juego1 = new Juego(1, "Cyberpunk 2077", 18000, "Rol", 5);
const juego2 = new Juego(2, "Minecraft", 15000, "Supervivencia", 4);
const juego3 = new Juego(3, "Slime Rancher", 7000, "Aventura", 8);
const juego4 = new Juego(4, "Red Dead Redemption 2", 20000, "Acción", 6);
const juego5 = new Juego(5, "Hollow Knight", 8000, "Acción", 10);
const juego6 = new Juego(6, "Terraria", 5000, "Aventura", 10);
const juego7 = new Juego(7, "GTA V", 15000, "Acción", 6);

const catalogoJuegos = [
    juego1, juego2, juego3, juego4,
    juego5, juego6, juego7
];

const formulario = document.querySelector("#formulario-juego");
const nombreInput = document.querySelector("#nombre");
const precioInput = document.querySelector("#precio");
const buscador = document.querySelector("#buscador");
const contenedorItems = document.querySelector("#contenedor-items");
const mensaje = document.querySelector("#mensaje");

function mostrarCatalogo(lista = catalogoJuegos) {
    contenedorItems.innerHTML = "";

    lista.forEach((juego) => {
        contenedorItems.innerHTML += `
            <div class="juego">
                <div>
                    <h3>${juego.nombre}</h3>
                    <p>Precio: $${juego.precio}</p>
                    <p>Categoría: ${juego.categoria}</p>
                    <p>Stock: ${juego.stock}</p>
                </div>
                <button class="boton-eliminar" data-id="${juego.id}">
                    Eliminar
                </button>
            </div>
        `;
    });
}

formulario.addEventListener("submit", (event) => {
    event.preventDefault();

    let nombre = nombreInput.value;
    let precio = Number(precioInput.value);

    if (nombre !== "" && precio > 0) {
        let nuevoId = catalogoJuegos.length + 1;

        let nuevoJuego = new Juego(
            nuevoId,
            nombre,
            precio,
            "Sin categoría",
            1
        );

        catalogoJuegos.push(nuevoJuego);

        mostrarCatalogo();

        mensaje.textContent = "¡Juego agregado correctamente!";
        formulario.reset();
    } else {
        mensaje.textContent = "Ingresá un nombre y un precio válido.";
    }
});

contenedorItems.addEventListener("click", (event) => {
    if (event.target.classList.contains("boton-eliminar")) {
        let id = Number(event.target.dataset.id);

        let posicion = catalogoJuegos.findIndex(
            juego => juego.id === id
        );

        if (posicion !== -1) {
            catalogoJuegos.splice(posicion, 1);
            mostrarCatalogo();
            mensaje.textContent = "Juego eliminado correctamente.";
        }
    }
});

buscador.addEventListener("keyup", () => {
    let texto = buscador.value.toLowerCase();

    let juegosFiltrados = catalogoJuegos.filter(
        juego => juego.nombre.toLowerCase().indexOf(texto) !== -1
    );

    mostrarCatalogo(juegosFiltrados);
});

mostrarCatalogo();
