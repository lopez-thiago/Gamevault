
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
const formulario = document.querySelector("#formulario-juego");
const nombreInput = document.querySelector("#nombre");
const precioInput = document.querySelector("#precio");
const buscador = document.querySelector("#buscador");
const contenedorItems = document.querySelector("#contenedor-items");
const mensaje = document.querySelector("#mensaje");
let catalogoJuegos = [];

let juegosGuardados = JSON.parse(localStorage.getItem("catalogoJuegos")) ?? null;

if (juegosGuardados !== null) {
    catalogoJuegos = juegosGuardados.map(juego => {
        return new Juego(
            juego.id,
            juego.nombre,
            juego.precio,
            juego.categoria,
            juego.stock
        );
    });
} else {
    catalogoJuegos = [
        new Juego(1, "Cyberpunk 2077", 18000, "Rol", 5),
        new Juego(2, "Minecraft", 15000, "Supervivencia", 4),
        new Juego(3, "Slime Rancher", 7000, "Aventura", 8),
        new Juego(4, "Red Dead Redemption 2", 20000, "Acción", 6),
        new Juego(5, "Hollow Knight", 8000, "Metroidvania", 10),
        new Juego(6, "Terraria", 5000, "Aventura", 10),
        new Juego(7, "GTA V", 15000, "Acción", 6)
    ];
}
function mostrarCatalogo(lista = catalogoJuegos) {
    contenedorItems.innerHTML = "";

  lista.forEach(({ nombre, precio, categoria, stock, id }) => {
        contenedorItems.innerHTML += `
            <div class="juego">
                <div>
                    <h3>${nombre}</h3>
                    <p>Precio: $${precio}</p>
                    <p>Categoría: ${categoria}</p>
                    <p>${stock > 0 ? "Disponible" : "Sin stock"}</p>
                </div>
                <button class="boton-eliminar" data-id="${id}">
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
       let nuevoId = 1;

catalogoJuegos.forEach(juego => {
    if (juego.id >= nuevoId) {
        nuevoId = juego.id + 1;
    }
});

        let nuevoJuego = new Juego(
            nuevoId,
            nombre,
            precio,
            "Sin categoría",
            1
        );

        catalogoJuegos.push(nuevoJuego);
        guardarCatalogo();
        mostrarCatalogo();

        mensaje.textContent = "¡Juego agregado correctamente!";
        formulario.reset();
    } else {
        mensaje.textContent = "Ingresá un nombre y un precio válido.";
    }
});
function guardarCatalogo() {
    localStorage.setItem("catalogoJuegos", JSON.stringify(catalogoJuegos));
}
contenedorItems.addEventListener("click", (event) => {
    if (event.target.classList.contains("boton-eliminar")) {
        let id = Number(event.target.dataset.id);

        let posicion = catalogoJuegos.findIndex(
            juego => juego.id === id
        );
if (posicion !== -1){
        catalogoJuegos.splice(posicion, 1);
        guardarCatalogo();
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
function obtenerJuegos() {
    return new Promise((resolve, reject) => {
        setTimeout(() => {
            if (catalogoJuegos.length > 0) {
                resolve(catalogoJuegos);
            } else {
                reject("No hay juegos disponibles");
            }
        }, 2000);
    });
}

async function cargarCatalogo() {
    try {
        mensaje.textContent = "Cargando catálogo...";

        let juegos = await obtenerJuegos();

        mostrarCatalogo(juegos);
        mensaje.textContent = juegos.length + " juegos cargados correctamente.";

    } catch (error) {
        mensaje.textContent = "No se pudo cargar el catálogo. Intentá nuevamente.";
    } finally {
        mensaje.textContent = "Carga del catálogo finalizada.";
    }
}

cargarCatalogo();
setTimeout(() => {
    mensaje.textContent = "¡Oferta especial! Tenés un 10% de descuento en tu próxima compra.";
}, 4000);
