alert ("Bienvenido a Gamevault")
let total= 0
let continuar = "si"
let catalogoJuegos = ["Minecraft","GTA V","Red Dead Redemption 2", "Hollow Knight", "Terraria"]
catalogoJuegos.push ("Fortnite")
catalogoJuegos.unshift("Cyberpunk 2077");
let eliminado = catalogoJuegos.pop();
catalogoJuegos.splice(2, 1, "Slime Rancher");
console.log ("se ha eliminado este juego:" + eliminado)
let stockJuegos = prompt("¿Que juego deseas buscar?");
catalogoJuegos.includes(stockJuegos);
if (catalogoJuegos.includes(stockJuegos)){
    console.log("su juego se encuentra en stock")
}
else{
    console.log("su juego no se encuentra en stock")
}
let posicion = catalogoJuegos.indexOf(stockJuegos);
if (posicion !== -1) {
    console.log("El juego se encuentra en la posición: " + posicion);
}
else{
     console.log("El juego no se encuentra");
}
function mostrarCatalogo() {
    console.log("===== GAMEVAULT =====");

    for (const juego of catalogoJuegos) {
        console.log(juego);
    }

    console.log("===== PRECIOS =====");
    console.log("$18000");
    console.log("$15000");
    console.log("$7000");
    console.log("$20000");
    console.log("$8000");
    console.log("$5000");
}
function calcularTotal(precio, cantidad){
 return precio * cantidad
}
const mostrarResultado = (mensaje) => {
    console.log(mensaje)
}
mostrarCatalogo();
while (continuar == "si"){ 
let eleccion = Number(prompt("elije el numero de juego que deseas añadir al carro"))
let cantidad = Number(prompt("¿Cuantas copias deseas añadir?"))
if (cantidad <= 0){console.log ("no se puede realizar la operacion")}
else{ if (eleccion == 1) {
    console.log("Cyberpunk 2077 añadido al carrito");
    total += calcularTotal(18000, cantidad);
}
else if (eleccion == 2) {
    console.log("Minecraft añadido al carrito");
    total += calcularTotal(15000, cantidad);
}
else if (eleccion == 3) {
    console.log("Slime Rancher añadido al carrito");
    total += calcularTotal(7000, cantidad);
}
else if (eleccion == 4) {
    console.log("Red Dead Redemption 2 añadido al carrito");
    total += calcularTotal(20000, cantidad);
}
else if (eleccion == 5) {
    console.log("Hollow Knight añadido al carrito");
    total += calcularTotal(8000, cantidad);
}
else if (eleccion == 6) {
    console.log("Terraria añadido al carrito");
    total += calcularTotal(5000, cantidad);
}
else {
    console.log("No se encontró el juego");
}

continuar = prompt("Desea continuar la compra si/no")
 }}
 mostrarResultado("El total de su compra es de $" + total)
alert("Compra realizada con exito,¡Vuelva pronto! ")